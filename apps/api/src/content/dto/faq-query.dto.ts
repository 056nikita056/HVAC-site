import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional } from 'class-validator';

export const faqScopeValues = ['general', 'delivery', 'install', 'warranty', 'product'] as const;
export type FaqScopeValue = (typeof faqScopeValues)[number];

export class FaqQueryDto {
  @IsOptional()
  @IsIn(faqScopeValues)
  scope?: FaqScopeValue;

  @IsOptional()
  @Transform(({ value }) => (value === undefined ? value : Number(value)))
  @Type(() => Number)
  @IsInt()
  targetId?: number;
}

