import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle, hours } from '@nestjs/throttler';

import { Public } from '../auth/decorators/public.decorator';
import { CreateLeadDto } from './dto/create-lead.dto';
import { QuizDto } from './dto/quiz.dto';
import { LeadThrottlerGuard } from './throttling/lead-throttler.guard';
import { LeadsService } from './leads.service';

@ApiTags('leads')
@Controller()
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Public()
  @Post('leads')
  @UseGuards(LeadThrottlerGuard)
  @Throttle({ default: { limit: 10, ttl: hours(1) } })
  createLead(@Body() dto: CreateLeadDto) {
    return this.leadsService.createLead(dto);
  }

  @Public()
  @Post('quiz')
  submitQuiz(@Body() dto: QuizDto) {
    return this.leadsService.submitQuiz(dto);
  }
}
