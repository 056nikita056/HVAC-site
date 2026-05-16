import bcrypt from 'bcrypt';

import {
  FaqCategory,
  PrismaClient,
  ProductSpecGroup,
  SlotStatus,
  UserRole,
  WinterMode
} from '../generated/client';

const prisma = new PrismaClient();

type SeedProduct = {
  sku: string;
  slug: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  descriptionPlain: string;
  descriptionSeo: string;
  suitableFor: string;
  price: string;
  priceWithInstall: string;
  oldPrice?: string;
  isPopular: boolean;
  winterMode: WinterMode;
  isInverter: boolean;
  hasWifi: boolean;
  noiseDb: number;
  areaMin: number;
  areaMax: number;
  btuCool: number;
  btuHeat: number;
  stockQty: number;
  specs: Array<{
    key: string;
    value: string;
    group: ProductSpecGroup;
    sortOrder: number;
  }>;
  imageAlt: string;
};

const brands = [
  {
    slug: 'mitsubishi-electric',
    name: 'Mitsubishi Electric',
    country: 'Japan',
    logoUrl: 'https://placehold.co/240x120?text=Mitsubishi+Electric',
    description: 'Premium Japanese HVAC systems for apartments, houses, and offices.',
    seoTitle: 'Mitsubishi Electric air conditioners',
    seoDescription: 'Reliable Mitsubishi Electric HVAC systems for home and business.',
    isActive: true
  },
  {
    slug: 'daikin',
    name: 'Daikin',
    country: 'Japan',
    logoUrl: 'https://placehold.co/240x120?text=Daikin',
    description: 'Energy-efficient Daikin climate systems with inverter control.',
    seoTitle: 'Daikin air conditioners',
    seoDescription: 'Daikin split and multi-split systems with installation.',
    isActive: true
  },
  {
    slug: 'hisense',
    name: 'Hisense',
    country: 'China',
    logoUrl: 'https://placehold.co/240x120?text=Hisense',
    description: 'Accessible and modern HVAC equipment for everyday comfort.',
    seoTitle: 'Hisense air conditioners',
    seoDescription: 'Hisense HVAC systems for apartments and private homes.',
    isActive: true
  }
] as const;

const categories = [
  {
    slug: 'split',
    name: 'Split Systems',
    parentSlug: null,
    description: 'Wall-mounted split air conditioners for residential spaces.',
    imageUrl: 'https://placehold.co/1200x800?text=Split',
    seoTitle: 'Split systems',
    seoDescription: 'Buy split-system air conditioners with installation.',
    seoText: 'A selection of residential split systems with different capacities.',
    sortOrder: 0,
    isActive: true
  },
  {
    slug: 'inverter',
    name: 'Inverter',
    parentSlug: 'split',
    description: 'Inverter split systems with precise temperature control.',
    imageUrl: 'https://placehold.co/1200x800?text=Inverter',
    seoTitle: 'Inverter air conditioners',
    seoDescription: 'Inverter AC units for quieter and more efficient operation.',
    seoText: 'Inverter models save power and maintain a stable microclimate.',
    sortOrder: 1,
    isActive: true
  },
  {
    slug: 'winter',
    name: 'Winter Kits',
    parentSlug: 'split',
    description: 'HVAC units designed for stable heating in cold weather.',
    imageUrl: 'https://placehold.co/1200x800?text=Winter',
    seoTitle: 'Winter-ready air conditioners',
    seoDescription: 'Low-temperature HVAC systems with enhanced heating range.',
    seoText: 'Models suited for winter operation and low ambient temperatures.',
    sortOrder: 2,
    isActive: true
  },
  {
    slug: 'multi-split',
    name: 'Multi-Split Systems',
    parentSlug: null,
    description: 'Outdoor units serving multiple indoor zones.',
    imageUrl: 'https://placehold.co/1200x800?text=Multi-Split',
    seoTitle: 'Multi-split systems',
    seoDescription: 'Multi-zone HVAC systems for apartments and homes.',
    seoText: 'Flexible multi-split solutions for several rooms from one outdoor unit.',
    sortOrder: 3,
    isActive: true
  }
] as const;

const products: SeedProduct[] = [
  {
    sku: 'MSZ-HR25VF',
    slug: 'mitsubishi-electric-msz-hr25vf',
    name: 'Mitsubishi Electric MSZ-HR25VF',
    brandSlug: 'mitsubishi-electric',
    categorySlug: 'inverter',
    descriptionPlain: 'Quiet inverter split system for bedrooms and small living rooms.',
    descriptionSeo: 'Mitsubishi Electric inverter AC for efficient cooling and heating.',
    suitableFor: 'Bedroom, nursery, small studio',
    price: '58990',
    priceWithInstall: '74990',
    oldPrice: '62990',
    isPopular: true,
    winterMode: WinterMode.MINUS_15,
    isInverter: true,
    hasWifi: false,
    noiseDb: 21,
    areaMin: 15,
    areaMax: 25,
    btuCool: 9000,
    btuHeat: 10000,
    stockQty: 7,
    specs: [
      { key: 'Compressor', value: 'Inverter', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Coverage area', value: '15-25 m2', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Cooling capacity', value: '2.5 kW', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Mitsubishi Electric MSZ-HR25VF wall-mounted air conditioner'
  },
  {
    sku: 'FTXF35E',
    slug: 'daikin-ftxf35e',
    name: 'Daikin FTXF35E',
    brandSlug: 'daikin',
    categorySlug: 'split',
    descriptionPlain: 'Balanced split system for medium rooms with efficient cooling.',
    descriptionSeo: 'Daikin split air conditioner for apartments and offices.',
    suitableFor: 'Living room, office, kitchen-studio',
    price: '46990',
    priceWithInstall: '61990',
    isPopular: true,
    winterMode: WinterMode.NONE,
    isInverter: false,
    hasWifi: false,
    noiseDb: 28,
    areaMin: 20,
    areaMax: 35,
    btuCool: 12000,
    btuHeat: 12500,
    stockQty: 11,
    specs: [
      { key: 'Compressor', value: 'On/Off', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Coverage area', value: '20-35 m2', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Indoor noise', value: '28 dB', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Daikin FTXF35E split air conditioner'
  },
  {
    sku: 'AS-13UW4RYDTV02',
    slug: 'hisense-as-13uw4ryd-tv02',
    name: 'Hisense AS-13UW4RYDTV02',
    brandSlug: 'hisense',
    categorySlug: 'winter',
    descriptionPlain: 'Winter-ready inverter unit with Wi-Fi for year-round comfort.',
    descriptionSeo: 'Hisense winter series AC with heating down to low outdoor temperatures.',
    suitableFor: 'Apartment, country house, insulated office',
    price: '52990',
    priceWithInstall: '66990',
    oldPrice: '56990',
    isPopular: false,
    winterMode: WinterMode.MINUS_25,
    isInverter: true,
    hasWifi: true,
    noiseDb: 23,
    areaMin: 18,
    areaMax: 35,
    btuCool: 12000,
    btuHeat: 13000,
    stockQty: 5,
    specs: [
      { key: 'Wi-Fi', value: 'Built-in', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Heating range', value: 'Up to -25C', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Refrigerant', value: 'R32', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Hisense winter inverter air conditioner'
  },
  {
    sku: 'MXZ-2F42VF',
    slug: 'mitsubishi-electric-mxz-2f42vf',
    name: 'Mitsubishi Electric MXZ-2F42VF',
    brandSlug: 'mitsubishi-electric',
    categorySlug: 'multi-split',
    descriptionPlain: 'Outdoor multi-split unit for two indoor zones in one apartment.',
    descriptionSeo: 'Mitsubishi Electric multi-split solution for two rooms.',
    suitableFor: 'Two-room apartment, townhouse',
    price: '119990',
    priceWithInstall: '137990',
    isPopular: true,
    winterMode: WinterMode.MINUS_15,
    isInverter: true,
    hasWifi: false,
    noiseDb: 34,
    areaMin: 35,
    areaMax: 55,
    btuCool: 18000,
    btuHeat: 19000,
    stockQty: 3,
    specs: [
      { key: 'Zones', value: '2 indoor units', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Compressor', value: 'Inverter', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Outdoor noise', value: '34 dB', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Mitsubishi Electric multi-split outdoor unit'
  },
  {
    sku: 'FTXM50R',
    slug: 'daikin-ftxm50r',
    name: 'Daikin FTXM50R',
    brandSlug: 'daikin',
    categorySlug: 'winter',
    descriptionPlain: 'Premium inverter heat pump with stable heating in severe cold.',
    descriptionSeo: 'Daikin premium winter inverter AC with extended heating range.',
    suitableFor: 'Private house, large living room, office',
    price: '104990',
    priceWithInstall: '120990',
    oldPrice: '109990',
    isPopular: true,
    winterMode: WinterMode.MINUS_30,
    isInverter: true,
    hasWifi: true,
    noiseDb: 19,
    areaMin: 35,
    areaMax: 50,
    btuCool: 18000,
    btuHeat: 20000,
    stockQty: 2,
    specs: [
      { key: 'Heating range', value: 'Up to -30C', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Wi-Fi', value: 'Included', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Indoor noise', value: '19 dB', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Daikin premium winter air conditioner'
  },
  {
    sku: 'AS-09UW4RYRCM05',
    slug: 'hisense-as-09uw4ryrcm05',
    name: 'Hisense AS-09UW4RYRCM05',
    brandSlug: 'hisense',
    categorySlug: 'inverter',
    descriptionPlain: 'Compact inverter model for small rooms with low noise.',
    descriptionSeo: 'Hisense compact inverter split system for bedrooms and studios.',
    suitableFor: 'Bedroom, guest room, studio',
    price: '35990',
    priceWithInstall: '47990',
    isPopular: false,
    winterMode: WinterMode.MINUS_15,
    isInverter: true,
    hasWifi: false,
    noiseDb: 38,
    areaMin: 12,
    areaMax: 22,
    btuCool: 7000,
    btuHeat: 8000,
    stockQty: 9,
    specs: [
      { key: 'Coverage area', value: '12-22 m2', group: ProductSpecGroup.BASIC, sortOrder: 0 },
      { key: 'Compressor', value: 'Inverter', group: ProductSpecGroup.BASIC, sortOrder: 1 },
      { key: 'Power consumption', value: '0.68 kW', group: ProductSpecGroup.TECH, sortOrder: 2 }
    ],
    imageAlt: 'Hisense compact inverter split air conditioner'
  }
];

const faqItems = [
  {
    question: 'How quickly can installation be scheduled?',
    answer: 'In most cases we can offer the nearest available slot within the next few days.',
    category: FaqCategory.GENERAL,
    sortOrder: 0,
    isActive: true
  },
  {
    question: 'Do you help choose the right capacity?',
    answer: 'Yes, we select a model based on room area, ceiling height, sun exposure, and usage.',
    category: FaqCategory.GENERAL,
    sortOrder: 1,
    isActive: true
  },
  {
    question: 'Is installation included in the displayed price?',
    answer: 'The catalog shows both equipment-only and equipment-with-installation pricing.',
    category: FaqCategory.GENERAL,
    sortOrder: 2,
    isActive: true
  }
] as const;

const teams = [
  { name: 'North Install Team', phone: '+7 912 345-10-10', isActive: true },
  { name: 'South Install Team', phone: '+7 912 345-20-20', isActive: true }
] as const;

function startOfLocalDay(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

async function upsertInstallationTeam(name: string, phone: string, isActive: boolean) {
  const existing = await prisma.installationTeam.findFirst({
    where: { name }
  });

  if (existing) {
    return prisma.installationTeam.update({
      where: { id: existing.id },
      data: { phone, isActive }
    });
  }

  return prisma.installationTeam.create({
    data: { name, phone, isActive }
  });
}

async function seedInstallationSlots(teamIds: number[]) {
  const today = startOfLocalDay(new Date());
  const slotDays = [1, 2, 3, 4, 5];
  const slotTemplates = [
    { timeFrom: '10:00', timeTo: '13:00' },
    { timeFrom: '14:00', timeTo: '17:00' }
  ];

  await prisma.installationSlot.deleteMany({
    where: {
      teamId: { in: teamIds },
      orderId: null,
      installationOrder: { is: null },
      date: {
        gte: today
      }
    }
  });

  const slotData = slotDays.flatMap((dayOffset, dayIndex) => {
    const date = new Date(today);
    date.setDate(today.getDate() + dayOffset);

    return slotTemplates.map((slot, slotIndex) => ({
      date,
      timeFrom: slot.timeFrom,
      timeTo: slot.timeTo,
      teamId: teamIds[(dayIndex + slotIndex) % teamIds.length],
      status: SlotStatus.FREE
    }));
  });

  await prisma.installationSlot.createMany({
    data: slotData
  });
}

export async function main() {
  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: {
        name: brand.name,
        logoUrl: brand.logoUrl,
        description: brand.description,
        country: brand.country,
        seoTitle: brand.seoTitle,
        seoDescription: brand.seoDescription,
        isActive: brand.isActive
      },
      create: brand
    });
  }

  for (const category of categories.filter((item) => item.parentSlug === null)) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        seoText: category.seoText,
        sortOrder: category.sortOrder,
        isActive: category.isActive,
        parentId: null
      },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        seoText: category.seoText,
        sortOrder: category.sortOrder,
        isActive: category.isActive
      }
    });
  }

  for (const category of categories.filter((item) => item.parentSlug !== null)) {
    const parent = await prisma.category.findUniqueOrThrow({
      where: { slug: category.parentSlug! }
    });

    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        seoText: category.seoText,
        sortOrder: category.sortOrder,
        isActive: category.isActive,
        parentId: parent.id
      },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
        seoText: category.seoText,
        sortOrder: category.sortOrder,
        isActive: category.isActive,
        parentId: parent.id
      }
    });
  }

  for (const product of products) {
    const brand = await prisma.brand.findUniqueOrThrow({
      where: { slug: product.brandSlug }
    });
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: product.categorySlug }
    });

    const savedProduct = await prisma.product.upsert({
      where: { sku: product.sku },
      update: {
        slug: product.slug,
        name: product.name,
        brandId: brand.id,
        categoryId: category.id,
        descriptionPlain: product.descriptionPlain,
        descriptionSeo: product.descriptionSeo,
        suitableFor: product.suitableFor,
        price: product.price,
        priceWithInstall: product.priceWithInstall,
        oldPrice: product.oldPrice,
        currency: 'RUB',
        isActive: true,
        isPopular: product.isPopular,
        stockQty: product.stockQty,
        winterMode: product.winterMode,
        isInverter: product.isInverter,
        hasWifi: product.hasWifi,
        noiseDb: product.noiseDb,
        areaMin: product.areaMin,
        areaMax: product.areaMax,
        btuCool: product.btuCool,
        btuHeat: product.btuHeat,
        seoTitle: product.name,
        seoDescription: product.descriptionSeo
      },
      create: {
        sku: product.sku,
        slug: product.slug,
        name: product.name,
        brandId: brand.id,
        categoryId: category.id,
        descriptionPlain: product.descriptionPlain,
        descriptionSeo: product.descriptionSeo,
        suitableFor: product.suitableFor,
        price: product.price,
        priceWithInstall: product.priceWithInstall,
        oldPrice: product.oldPrice,
        currency: 'RUB',
        isActive: true,
        isPopular: product.isPopular,
        stockQty: product.stockQty,
        winterMode: product.winterMode,
        isInverter: product.isInverter,
        hasWifi: product.hasWifi,
        noiseDb: product.noiseDb,
        areaMin: product.areaMin,
        areaMax: product.areaMax,
        btuCool: product.btuCool,
        btuHeat: product.btuHeat,
        seoTitle: product.name,
        seoDescription: product.descriptionSeo
      }
    });

    await prisma.productImage.deleteMany({
      where: { productId: savedProduct.id }
    });

    await prisma.productSpec.deleteMany({
      where: { productId: savedProduct.id }
    });

    await prisma.productImage.create({
      data: {
        productId: savedProduct.id,
        url: 'https://placehold.co/800x600',
        alt: product.imageAlt,
        sortOrder: 0,
        isMain: true
      }
    });

    await prisma.productSpec.createMany({
      data: product.specs.map((spec) => ({
        productId: savedProduct.id,
        key: spec.key,
        value: spec.value,
        group: spec.group,
        sortOrder: spec.sortOrder
      }))
    });
  }

  const seededTeams = [];
  for (const team of teams) {
    seededTeams.push(await upsertInstallationTeam(team.name, team.phone, team.isActive));
  }

  await seedInstallationSlots(seededTeams.map((team) => team.id));

  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@klimat72.ru' },
    update: {
      name: 'Klimat72 Admin',
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
      isActive: true
    },
    create: {
      email: 'admin@klimat72.ru',
      name: 'Klimat72 Admin',
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
      isActive: true
    }
  });

  for (const item of faqItems) {
    const existing = await prisma.faqItem.findFirst({
      where: {
        question: item.question,
        category: item.category
      }
    });

    if (existing) {
      await prisma.faqItem.update({
        where: { id: existing.id },
        data: {
          answer: item.answer,
          sortOrder: item.sortOrder,
          isActive: item.isActive,
          targetId: null
        }
      });
    } else {
      await prisma.faqItem.create({
        data: {
          question: item.question,
          answer: item.answer,
          category: item.category,
          sortOrder: item.sortOrder,
          isActive: item.isActive
        }
      });
    }
  }

  await prisma.page.upsert({
    where: { slug: 'delivery' },
    update: {
      title: 'Delivery and Installation',
      content:
        'We deliver HVAC equipment across Tyumen and coordinate installation using available team slots.',
      seoTitle: 'Delivery and installation',
      seoDescription: 'Delivery terms and installation workflow for Klimat72 customers.',
      isActive: true
    },
    create: {
      slug: 'delivery',
      title: 'Delivery and Installation',
      content:
        'We deliver HVAC equipment across Tyumen and coordinate installation using available team slots.',
      seoTitle: 'Delivery and installation',
      seoDescription: 'Delivery terms and installation workflow for Klimat72 customers.',
      isActive: true
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Seed failed', error);
    await prisma.$disconnect();
    process.exit(1);
  });
