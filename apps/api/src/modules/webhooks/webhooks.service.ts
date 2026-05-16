import { Injectable } from '@nestjs/common';

import { HandleWebhookDto } from './dto/handle-webhook.dto';

@Injectable()
export class WebhooksService {
  handleWebhook(dto: HandleWebhookDto) {
    return {
      message: 'Webhook endpoint scaffold',
      payload: dto
    };
  }
}
