import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { Public } from '../auth/decorators/public.decorator';
import { ContentService } from './content.service';
import { FaqQueryDto } from './dto/faq-query.dto';

@ApiTags('content')
@Controller('content')
@Public()
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('pages/:slug')
  getPageBySlug(@Param('slug') slug: string) {
    return this.contentService.getPageBySlug(slug);
  }

  @Get('faq')
  getFaq(@Query() query: FaqQueryDto) {
    return this.contentService.getFaq(query);
  }

  @Get('promotions/active')
  getActivePromotions() {
    return this.contentService.getActivePromotions();
  }
}
