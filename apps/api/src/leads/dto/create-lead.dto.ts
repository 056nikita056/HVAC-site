import { LeadType } from '@repo/database';
import { IsEmail, IsEnum, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class CreateLeadDto {
  @IsEnum(LeadType)
  type!: LeadType;

  @IsString()
  @MaxLength(100)
  name!: string;

  @IsString()
  @Matches(/^\+7\d{10}$/)
  phone!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  message?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  sourcePage?: string;
}

