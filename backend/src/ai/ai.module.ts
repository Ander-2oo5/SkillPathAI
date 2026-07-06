import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { CoachController } from './coach/coach.controller';
import { PlanController } from './plan/plan.controller';
import { PlanService } from './plan/plan.service';
import { AssessmentController } from './assessment/assessment.controller';
import { AssessmentService } from './assessment/assessment.service';

@Module({
  controllers: [CoachController, PlanController, AssessmentController],
  providers: [AiService, PlanService, AssessmentService],
  exports: [AiService, AssessmentService],
})
export class AiModule {}
