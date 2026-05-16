import { Injectable, NotFoundException } from '@nestjs/common';
import { FaqCategory } from '@repo/database';

import { PrismaService } from '../modules/prisma/prisma.service';
import { FaqQueryDto, FaqScopeValue } from './dto/faq-query.dto';

@Injectable()
export class ContentService {
  constructor(private readonly prisma: PrismaService) {}

  async getPageBySlug(slug: string) {
    const page = await this.prisma.page.findFirst({
      where: {
        slug,
        isActive: true
      }
    });

    if (!page) {
      throw new NotFoundException('Page not found');
    }

    return page;
  }

  async getFaq(query: FaqQueryDto) {
    const category = query.scope ? this.toFaqCategory(query.scope) : undefined;

    return this.prisma.faqItem.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
        ...(query.targetId !== undefined ? { targetId: String(query.targetId) } : {})
      },
      orderBy: [{ sortOrder: 'asc' }, { question: 'asc' }]
    });
  }

  async getActivePromotions() {
    const now = new Date();

    return this.prisma.promotion.findMany({
      where: {
        isActive: true,
        startAt: {
          lte: now
        },
        endAt: {
          gte: now
        }
      },
      orderBy: [{ startAt: 'asc' }, { title: 'asc' }]
    });
  }

  private toFaqCategory(scope: FaqScopeValue) {
    const map: Record<FaqScopeValue, FaqCategory> = {
      general: FaqCategory.GENERAL,
      delivery: FaqCategory.DELIVERY,
      install: FaqCategory.INSTALL,
      warranty: FaqCategory.WARRANTY,
      product: FaqCategory.PRODUCT
    };

    return map[scope];
  }
}

