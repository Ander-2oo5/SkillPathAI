import { IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GeneratePlanDto {
  @ApiProperty({ description: 'IDs de preguntas respondidas incorrectamente durante el test técnico' })
  @IsArray()
  @IsString({ each: true })
  wrongQuestionIds: string[];
}
