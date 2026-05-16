import { Injectable } from '@nestjs/common';
import { Prisma, StockStatus, WinterMode } from '@repo/database';

import { ProductCardDto } from '../catalog/dto/product-card.dto';
import { PrismaService } from '../modules/prisma/prisma.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { QuizDto } from './dto/quiz.dto';

type QuizProductRow = Prisma.ProductGetPayload<{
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

const quizProductIncludes = {
  brand: true,
  category: true,
  images: {
    orderBy: {
      sortOrder: 'asc'
    }
  }
} satisfies Prisma.ProductInclude;

@Injectable()
export class LeadsService {
  constructor(private readonly prisma: PrismaService) {}

  async createLead(dto: CreateLeadDto) {
    const lead = await this.prisma.lead.create({
      data: {
        type: dto.type,
        name: dto.name,
        phone: dto.phone,
        email: dto.email,
        message: dto.message,
        sourcePage: dto.sourcePage
      },
      select: {
        id: true,
        createdAt: true
      }
    });

    return lead;
  }

  async submitQuiz(dto: QuizDto) {
    const { answers } = dto;
    const btuRange = this.getAreaBtuRange(answers.area);
    const budgetRange = this.getBudgetRange(answers.budget);

    const products = await this.prisma.product.findMany({
      where: {
        isActive: true,
        ...(btuRange
          ? {
              btuCool: {
                gte: btuRange.min,
                lte: btuRange.max
              }
            }
          : {}),
        ...(budgetRange
          ? {
              priceWithInstall: {
                ...(budgetRange.min !== undefined ? { gte: budgetRange.min } : {}),
                ...(budgetRange.max !== undefined ? { lte: budgetRange.max } : {})
              }
            }
          : {}),
        ...(answers.noise === 'yes_critical'
          ? {
              noiseDb: {
                lte: 25
              }
            }
          : {}),
        ...(answers.winter === 'minus_25'
          ? {
              winterMode: {
                in: [WinterMode.MINUS_25, WinterMode.MINUS_30]
              }
            }
          : answers.winter === 'minus_15'
            ? {
                winterMode: {
                  in: [WinterMode.MINUS_15, WinterMode.MINUS_25, WinterMode.MINUS_30]
                }
              }
            : {})
      },
      include: quizProductIncludes,
      orderBy: [{ isPopular: 'desc' }, { priceWithInstall: 'asc' }],
      take: 12
    });

    return products.slice(0, 3).map((product) => ({
      ...this.toProductCardDto(product),
      matchReasons: this.buildMatchReasons(product, answers, btuRange, budgetRange)
    }));
  }

  private getAreaBtuRange(area: string) {
    const value = Number(area);

    if (Number.isNaN(value)) {
      return null;
    }

    if (value <= 20) {
      return { min: 5000, max: 7000 };
    }

    if (value <= 35) {
      return { min: 7000, max: 9000 };
    }

    if (value <= 50) {
      return { min: 9000, max: 12000 };
    }

    return { min: 12000, max: 24000 };
  }

  private getBudgetRange(budget: string) {
    const normalized = budget.trim().toLowerCase();

    if (/^\d+$/.test(normalized)) {
      return { max: Number(normalized) };
    }

    if (normalized.includes('plus')) {
      const min = Number(normalized.replace(/\D/g, ''));
      return Number.isNaN(min) ? null : { min };
    }

    const numbers = normalized.match(/\d+/g)?.map(Number) ?? [];
    if (numbers.length >= 2) {
      return { min: numbers[0], max: numbers[1] };
    }

    return null;
  }

  private buildMatchReasons(
    product: QuizProductRow,
    answers: QuizDto['answers'],
    btuRange: { min: number; max: number } | null,
    budgetRange: { min?: number; max?: number } | null
  ) {
    const reasons: string[] = [];

    if (btuRange && product.btuCool && product.btuCool >= btuRange.min && product.btuCool <= btuRange.max) {
      reasons.push(`Suitable BTU range for ${answers.area} m2`);
    }

    if (
      budgetRange &&
      (budgetRange.min === undefined || Number(product.priceWithInstall) >= budgetRange.min) &&
      (budgetRange.max === undefined || Number(product.priceWithInstall) <= budgetRange.max)
    ) {
      reasons.push('Matches your budget');
    }

    if (answers.noise === 'yes_critical' && (product.noiseDb ?? 999) <= 25) {
      reasons.push('Low noise level');
    }

    if (
      answers.winter === 'minus_25' &&
      [WinterMode.MINUS_25, WinterMode.MINUS_30].includes(product.winterMode)
    ) {
      reasons.push('Suitable for cold winter operation');
    }

    if (answers.roomType) {
      reasons.push(`Good fit for ${answers.roomType}`);
    }

    if (reasons.length === 0) {
      reasons.push('Closest overall match');
    }

    return reasons;
  }

  private toProductCardDto(product: QuizProductRow): ProductCardDto {
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      brandName: product.brand.name,
      categorySlug: product.category.slug,
      mainImageUrl:
        product.images.find((image) => image.isMain)?.url ?? product.images[0]?.url ?? null,
      price: Number(product.price),
      priceWithInstall: Number(product.priceWithInstall),
      oldPrice: product.oldPrice ? Number(product.oldPrice) : null,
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

  private buildBadges(product: QuizProductRow) {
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
}
