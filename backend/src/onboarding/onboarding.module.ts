import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { CareersModule } from '../careers/careers.module';
import { AiModule } from '../ai/ai.module';
import { OnboardingController } from './onboarding.controller';
import { OnboardingService } from './onboarding.service';

@Module({
  imports: [
    MulterModule.register({
      dest: './uploads/cv',
    }),
    CareersModule,
    AiModule,
  ],
  controllers: [OnboardingController],
  providers: [OnboardingService],
})
export class OnboardingModule {}
