import { IsString, Length, Matches } from 'class-validator';

export class TotpVerifyDto {
  @IsString()
  tempToken!: string;

  @IsString()
  @Length(6, 6)
  @Matches(/^\d{6}$/)
  code!: string;
}

