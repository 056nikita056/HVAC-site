import { Type } from 'class-transformer';
import { IsDefined, ValidateNested } from 'class-validator';

import { QuizAnswersDto } from './quiz-answers.dto';

export class QuizDto {
  @IsDefined()
  @ValidateNested()
  @Type(() => QuizAnswersDto)
  answers!: QuizAnswersDto;
}

