import {
  Injectable,
  Logger,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit
} from '@nestjs/common';
import {
  Prisma,
  ProductSpecGroup,
  StockStatus,
  WinterMode
} from '@repo/database';
import Redis from 'ioredis';

import { PrismaService } from '../modules/prisma/prisma.service';
import {
  CatalogQueryDto,
  CatalogSortValue,
  WinterQueryValue
} from './dto/catalog-query.dto';
import { ProductCardDto } from './dto/product-card.dto';

type CatalogProductRow = Prisma.ProductGetPayload<{
  include: {
    brand: true;
    category: true;
    images: {
      orderBy: {
        sortOrder: 'asc';
      };
    };
  };
}>;

type FullProductRow = Prisma.ProductGetPayload<{
  include: {
    brand: true;
    category: true;
    images: {
      orderBy: [{ isMain: 'desc' }, { sortOrder: 'asc' }];
    };
    specs: {
      orderBy: [{ group: 'asc' }, { sortOrder: 'asc' }];
    };
    reviews: {
      where: {
        isApproved: true;
      };
      orderBy: {
        createdAt: 'desc';
      };
      take: 10;
    };
  };
}>;

const CACHE_TTL_SECONDS = 60 * 5;
const catalogIncludes = {
  brand: true,
  category: true,
  images: {
    orderBy: {
      sortOrder: 'asc'
    }
  }
} satisfies Prisma.ProductInclude;

@Injectable()
export class CatalogService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CatalogService.name);
  private redis: Redis | null = null;
  private redisReady = false;

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const redisUrl = process.env.REDIS_URL;

    if (!redisUrl) {
      return;
    }

    this.redis = new Redis(redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false
    });

    this.redis.on('ready', () => {
      this.redisReady = true;
    });

    this.redis.on('close', () => {
      this.redisReady = false;
    });

    this.redis.on('error', (error) => {
      this.redisReady = false;
      this.logger.warn(`Redis unavailable: ${error.message}`);
    });

    try {
      await this.redis.connect();
    } catch (error) {
      this.redisReady = false;
      this.logger.warn('Redis connection failed, continuing without cache');
    }
  }

  async onModuleDestroy() {
    if (this.redis) {
      await this.redis.quit().catch(() => undefined);
      this.redis = null;
    }
  }

  async getCatalog(query: CatalogQueryDto) {
    const cacheKey = this.buildCacheKey('catalog', query);

    return this.getOrSetCache(cacheKey, async () => {
      const where = await this.buildCatalogWhere(query);
      const orderBy = this.buildCatalogOrderBy(query.sort);
      const skip = (query.page - 1) * query.perPage;

      const [items, total] = await this.prisma.$transaction([
        this.prisma.product.findMany({
          where,
          include: catalogIncludes,
          orderBy,
          skip,
          take: query.perPage
        }),
        this.prisma.product.count({ where })
      ]);

      const totalPages = Math.max(1, Math.ceil(total / query.perPage));

      return {
        data: items.map((item) => this.toProductCardDto(item)),
        total,
        page: query.page,
        perPage: query.perPage,
        totalPages
      };
    });
  }

  async getCategories() {
    return this.getOrSetCache('catalog:categories', async () => {
      const categories = await this.prisma.category.findMany({
        where: {
          isActive: true
        },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }]
      });

      const byParent = new Map<string | null, typeof categories>();
      for (const category of categories) {
        const key = category.parentId ?? null;
        const current = byParent.get(key) ?? [];
        current.push(category);
        byParent.set(key, current);
      }

      const buildTree = (parentId: string | null) =>
        (byParent.get(parentId) ?? []).map((category) => ({
          id: category.id,
          slug: category.slug,
          name: category.name,
          description: category.description,
          imageUrl: category.imageUrl,
          seoTitle: category.seoTitle,
          seoDescription: category.seoDescription,
          seoText: category.seoText,
          sortOrder: category.sortOrder,
          children: buildTree(category.id)
        }));

      return buildTree(null);
    });
  }

  async getBrands() {
    return this.getOrSetCache('catalog:brands', async () =>
      this.prisma.brand.findMany({
        where: {
          isActive: true
        },
        orderBy: {
          name: 'asc'
        },
        select: {
          id: true,
          slug: true,
          name: true,
          logoUrl: true,
          description: true,
          country: true
        }
      })
    );
  }

  async getProductBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        brand: true,
        category: true,
        images: {
          orderBy: [{ isMain: 'desc' }, { sortOrder: 'asc' }]
        },
        specs: {
          orderBy: [{ group: 'asc' }, { sortOrder: 'asc' }]
        },
        reviews: {
          where: {
            isApproved: true
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        }
      }
    });

    if (!product || !product.isActive) {
      throw new NotFoundException('Product not found');
    }

    const [faqItems, similar] = await Promise.all([
      this.prisma.faqItem.findMany({
        where: {
          isActive: true,
          targetId: product.id
        },
        orderBy: [{ sortOrder: 'asc' }, { question: 'asc' }]
      }),
      this.prisma.product.findMany({
        where: {
          id: { not: product.id },
          isActive: true,
          categoryId: product.categoryId,
          price: {
            gte: this.percentFloor(product.price, 0.8),
            lte: this.percentCeil(product.price, 1.2)
          },
          ...(product.btuCool
            ? {
                btuCool: {
                  gte: Math.floor(product.btuCool * 0.85),
                  lte: Math.ceil(product.btuCool * 1.15)
                }
              }
            : {})
        },
        include: catalogIncludes,
        orderBy: [{ isPopular: 'desc' }, { createdAt: 'desc' }],
        take: 4
      })
    ]);

    return {
      id: product.id,
      slug: product.slug,
      sku: product.sku,
      name: product.name,
      descriptionPlain: product.descriptionPlain,
      descriptionSeo: product.descriptionSeo,
      suitableFor: product.suitableFor,
      price: this.toNumber(product.price),
      priceWithInstall: this.toNumber(product.priceWithInstall),
      oldPrice: this.toNullableNumber(product.oldPrice),
      currency: product.currency,
      stockStatus: product.stockStatus,
      stockQty: product.stockQty,
      isPopular: product.isPopular,
      winterMode: product.winterMode,
      isInverter: product.isInverter,
      hasWifi: product.hasWifi,
      noiseDb: product.noiseDb,
      areaMin: product.areaMin,
      areaMax: product.areaMax,
      btuCool: product.btuCool,
      btuHeat: product.btuHeat,
      seoTitle: product.seoTitle,
      seoDescription: product.seoDescription,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      brand: {
        id: product.brand.id,
        slug: product.brand.slug,
        name: product.brand.name,
        logoUrl: product.brand.logoUrl,
        country: product.brand.country
      },
      category: {
        id: product.category.id,
        slug: product.category.slug,
        name: product.category.name
      },
      images: product.images.map((image) => ({
        id: image.id,
        url: image.url,
        alt: image.alt,
        sortOrder: image.sortOrder,
        isMain: image.isMain
      })),
      specs: this.groupSpecs(product),
      reviews: product.reviews.map((review) => ({
        id: review.id,
        serviceType: review.serviceType,
        customerName: review.customerName,
        rating: review.rating,
        text: review.text,
        photos: review.photos,
        createdAt: review.createdAt
      })),
      faqItems,
      similar: similar.map((item) => this.toProductCardDto(item))
    };
  }

  async searchProducts(query: string) {
    const searchTerm = query.trim();

    const rows = await this.prisma.$queryRaw<Array<{ id: string }>>(Prisma.sql`
      SELECT p.id
      FROM "Product" p
      WHERE p."isActive" = true
        AND to_tsvector(
          'simple',
          concat_ws(' ', p."name", coalesce(p."descriptionPlain", ''), p."sku")
        ) @@ websearch_to_tsquery('simple', ${searchTerm})
      ORDER BY ts_rank(
        to_tsvector(
          'simple',
          concat_ws(' ', p."name", coalesce(p."descriptionPlain", ''), p."sku")
        ),
        websearch_to_tsquery('simple', ${searchTerm})
      ) DESC,
      p."isPopular" DESC,
      p."createdAt" DESC
      LIMIT 10
    `);

    if (rows.length === 0) {
      return [];
    }

    const products = await this.prisma.product.findMany({
      where: {
        id: {
          in: rows.map((row) => row.id)
        }
      },
      include: catalogIncludes
    });

    const byId = new Map(products.map((product) => [product.id, product]));

    return rows
      .map((row) => byId.get(row.id))
      .filter((item): item is CatalogProductRow => Boolean(item))
      .map((item) => this.toProductCardDto(item));
  }

  private async buildCatalogWhere(query: CatalogQueryDto): Promise<Prisma.ProductWhereInput> {
    const where: Prisma.ProductWhereInput = {
      isActive: true
    };
    const andFilters: Prisma.ProductWhereInput[] = [];

    if (query.category) {
      const category = await this.prisma.category.findUnique({
        where: { slug: query.category },
        select: { id: true }
      });

      if (category) {
        const categoryIds = await this.prisma.category.findMany({
          where: {
            OR: [{ id: category.id }, { parentId: category.id }]
          },
          select: {
            id: true
          }
        });

        where.categoryId = {
          in: categoryIds.map((item) => item.id)
        };
      } else {
        where.categoryId = '__missing_category__';
      }
    }

    if (query.brand?.length) {
      where.brand = {
        is: {
          slug: {
            in: query.brand
          }
        }
      };
    }

    if (query.priceMin !== undefined || query.priceMax !== undefined) {
      where.price = {
        ...(query.priceMin !== undefined ? { gte: query.priceMin } : {}),
        ...(query.priceMax !== undefined ? { lte: query.priceMax } : {})
      };
    }

    if (query.btuMin !== undefined || query.btuMax !== undefined) {
      where.btuCool = {
        ...(query.btuMin !== undefined ? { gte: query.btuMin } : {}),
        ...(query.btuMax !== undefined ? { lte: query.btuMax } : {})
      };
    }

    if (query.area !== undefined) {
      andFilters.push(
        {
          areaMin: {
            lte: query.area
          }
        },
        {
          areaMax: {
            gte: query.area
          }
        }
      );
    }

    if (query.inverter !== undefined) {
      where.isInverter = query.inverter;
    }

    if (query.wifi !== undefined) {
      where.hasWifi = query.wifi;
    }

    if (query.winter) {
      where.winterMode = this.toWinterMode(query.winter);
    }

    if (query.inStock) {
      where.stockStatus = StockStatus.IN_STOCK;
      where.stockQty = {
        gt: 0
      };
    }

    if (andFilters.length > 0) {
      where.AND = andFilters;
    }

    return where;
  }

  private buildCatalogOrderBy(sort: CatalogSortValue): Prisma.ProductOrderByWithRelationInput[] {
    switch (sort) {
      case 'price_asc':
        return [{ price: 'asc' }, { isPopular: 'desc' }, { createdAt: 'desc' }];
      case 'price_desc':
        return [{ price: 'desc' }, { isPopular: 'desc' }, { createdAt: 'desc' }];
      case 'newest':
        return [{ createdAt: 'desc' }, { isPopular: 'desc' }];
      case 'area':
        return [{ areaMax: 'asc' }, { areaMin: 'asc' }, { createdAt: 'desc' }];
      case 'noise':
        return [{ noiseDb: 'asc' }, { isPopular: 'desc' }, { createdAt: 'desc' }];
      case 'popular':
      default:
        return [{ isPopular: 'desc' }, { createdAt: 'desc' }];
    }
  }

  private toProductCardDto(product: CatalogProductRow): ProductCardDto {
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      brandName: product.brand.name,
      categorySlug: product.category.slug,
      mainImageUrl:
        product.images.find((image) => image.isMain)?.url ?? product.images[0]?.url ?? null,
      price: this.toNumber(product.price),
      priceWithInstall: this.toNumber(product.priceWithInstall),
      oldPrice: this.toNullableNumber(product.oldPrice),
      stockStatus: product.stockStatus,
      isPopular: product.isPopular,
      winterMode: product.winterMode,
      isInverter: product.isInverter,
      noiseDb: product.noiseDb,
      areaMin: product.areaMin,
      areaMax: product.areaMax,
      badges: this.buildBadges(product)
    };
  }

  private buildBadges(product: CatalogProductRow) {
    const badges: string[] = [];

    if (product.isPopular) {
      badges.push('Popular');
    }

    if (product.isInverter) {
      badges.push('Inverter');
    }

    if (product.hasWifi) {
      badges.push('Wi-Fi');
    }

    if (product.winterMode !== WinterMode.NONE) {
      badges.push(`Winter ${this.toWinterLabel(product.winterMode)}`);
    }

    if (product.stockStatus === StockStatus.IN_STOCK && product.stockQty > 0) {
      badges.push('In stock');
    }

    return badges;
  }

  private groupSpecs(product: FullProductRow) {
    const groups: Record<string, Array<{ key: string; value: string; sortOrder: number }>> = {};

    for (const spec of product.specs) {
      if (!groups[spec.group]) {
        groups[spec.group] = [];
      }

      groups[spec.group].push({
        key: spec.key,
        value: spec.value,
        sortOrder: spec.sortOrder
      });
    }

    return {
      [ProductSpecGroup.BASIC]: groups[ProductSpecGroup.BASIC] ?? [],
      [ProductSpecGroup.TECH]: groups[ProductSpecGroup.TECH] ?? [],
      [ProductSpecGroup.INSTALL]: groups[ProductSpecGroup.INSTALL] ?? [],
      [ProductSpecGroup.OTHER]: groups[ProductSpecGroup.OTHER] ?? []
    };
  }

  private toWinterMode(value: WinterQueryValue): WinterMode {
    const map: Record<WinterQueryValue, WinterMode> = {
      none: WinterMode.NONE,
      minus_15: WinterMode.MINUS_15,
      minus_25: WinterMode.MINUS_25,
      minus_30: WinterMode.MINUS_30
    };

    return map[value];
  }

  private toWinterLabel(value: WinterMode) {
    switch (value) {
      case WinterMode.MINUS_15:
        return '-15C';
      case WinterMode.MINUS_25:
        return '-25C';
      case WinterMode.MINUS_30:
        return '-30C';
      case WinterMode.NONE:
      default:
        return '';
    }
  }

  private toNumber(value: Prisma.Decimal | number) {
    return Number(value);
  }

  private toNullableNumber(value: Prisma.Decimal | null) {
    return value === null ? null : Number(value);
  }

  private percentFloor(value: Prisma.Decimal, multiplier: number) {
    return new Prisma.Decimal(value).mul(multiplier).toDecimalPlaces(2);
  }

  private percentCeil(value: Prisma.Decimal, multiplier: number) {
    return new Prisma.Decimal(value).mul(multiplier).toDecimalPlaces(2);
  }

  private buildCacheKey(prefix: string, query: Record<string, unknown>) {
    const entries = Object.entries(query)
      .filter(([, value]) => value !== undefined && value !== null && value !== '')
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, value]) => [key, Array.isArray(value) ? [...value].sort() : value]);

    return `${prefix}:${JSON.stringify(entries)}`;
  }

  private async getOrSetCache<T>(key: string, factory: () => Promise<T>) {
    if (!this.redis || !this.redisReady) {
      return factory();
    }

    try {
      const cached = await this.redis.get(key);
      if (cached) {
        return JSON.parse(cached) as T;
      }
    } catch (error) {
      this.logger.warn(`Cache read failed for ${key}`);
    }

    const value = await factory();

    try {
      await this.redis.set(key, JSON.stringify(value), 'EX', CACHE_TTL_SECONDS);
    } catch (error) {
      this.logger.warn(`Cache write failed for ${key}`);
    }

    return value;
  }
}
