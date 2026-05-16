import { IsString, Length, Matches } from 'class-validator';

export class TotpConfirmDto {
  @IsString()
  secret!: string;

  @IsString()
  @Length(6, 6)
  @Matches(/^\d{6}$/)
  code!: string;
}

