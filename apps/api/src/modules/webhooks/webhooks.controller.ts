import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { HandleWebhookDto } from './dto/handle-webhook.dto';
import { WebhooksService } from './webhooks.service';

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post()
  handleWebhook(@Body() dto: HandleWebhookDto) {
    return this.webhooksService.handleWebhook(dto);
  }
}

