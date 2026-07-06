import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AssessmentService } from './assessment.service';
import { GenerateQuestionsDto } from './assessment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('AI Assessment')
@Controller('ai/assessment')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AssessmentController {
  constructor(private assessmentService: AssessmentService) {}

  @Post('generate')
  generate(@Body() dto: GenerateQuestionsDto) {
    return this.assessmentService.generateQuestions(dto);
  }
}
