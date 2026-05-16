import { IsString } from 'class-validator';

export class QuizAnswersDto {
  @IsString()
  area!: string;

  @IsString()
  roomType!: string;

  @IsString()
  budget!: string;

  @IsString()
  noise!: string;

  @IsString()
  winter!: string;
}

