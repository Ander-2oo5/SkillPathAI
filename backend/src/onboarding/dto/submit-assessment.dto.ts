import { IsArray, IsString, IsNumber } from 'class-validator';

export class SubmitAssessmentDto {
  @IsArray()
  @IsString({ each: true })
  answers: string[];
}
