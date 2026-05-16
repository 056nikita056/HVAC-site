import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min
} from 'class-validator';

export const winterQueryValues = ['none', 'minus_15', 'minus_25', 'minus_30'] as const;
export type WinterQueryValue = (typeof winterQueryValues)[number];

export const catalogSortValues = [
  'popular',
  'price_asc',
  'price_desc',
  'newest',
  'area',
  'noise'
] as const;
export type CatalogSortValue = (typeof catalogSortValues)[number];

function parseBoolean(value: unknown) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    if (value === 'true') {
      return true;
    }

    if (value === 'false') {
      return false;
    }
  }

  return value;
}

function parseStringArray(value: unknown) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return value;
}

export class CatalogQueryDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @Transform(({ value }) => parseStringArray(value))
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  brand?: string[];

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  priceMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  priceMax?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  btuMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  btuMax?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  area?: number;

  @IsOptional()
  @Transform(({ value }) => parseBoolean(value))
  @IsBoolean()
  inverter?: boolean;

  @IsOptional()
  @Transform(({ value }) => parseBoolean(value))
  @IsBoolean()
  wifi?: boolean;

  @IsOptional()
  @IsIn(winterQueryValues)
  winter?: WinterQueryValue;

  @IsOptional()
  @Transform(({ value }) => parseBoolean(value))
  @IsBoolean()
  inStock?: boolean;

  @IsOptional()
  @IsIn(catalogSortValues)
  sort: CatalogSortValue = 'popular';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(48)
  perPage: number = 24;
}
