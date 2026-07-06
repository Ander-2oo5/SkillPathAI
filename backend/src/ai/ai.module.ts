import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { CoachController } from './coach/coach.controller';
import { PlanController } from './plan/plan.controller';
import { PlanService } from './plan/plan.service';

@Module({
  controllers: [CoachController, PlanController],
  providers: [AiService, PlanService],
  exports: [AiService],
})
export class AiModule {}
