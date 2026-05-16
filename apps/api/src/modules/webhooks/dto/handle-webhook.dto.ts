import { IsObject, IsOptional, IsString } from 'class-validator';

export class HandleWebhookDto {
  @IsString()
  source!: string;

  @IsOptional()
  @IsString()
  event?: string;

  @IsObject()
  payload!: Record<string, unknown>;
}

