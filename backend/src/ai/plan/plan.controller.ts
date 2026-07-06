import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PlanService } from './plan.service';
import { GeneratePlanDto } from './plan.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('AI Plan')
@Controller('ai/plan')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PlanController {
  constructor(private planService: PlanService) {}

  @Post('generate')
  generate(
    @CurrentUser('id') userId: string,
    @Body() dto: GeneratePlanDto,
  ) {
    return this.planService.generate(userId, dto.wrongQuestionIds);
  }
}
