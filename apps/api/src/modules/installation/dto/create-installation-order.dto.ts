import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateInstallationOrderDto {
  @IsString()
  customerId!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  slotId?: number;

  @IsOptional()
  @IsString()
  equipmentBrand?: string;

  @IsOptional()
  @IsString()
  equipmentModel?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1900)
  equipmentYear?: number;

  @IsOptional()
  @IsString()
  comment?: string;
}

