import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { v4 as uuid } from 'uuid';
import { OnboardingService } from './onboarding.service';
import { SubmitProfileDto } from './dto/submit-profile.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Onboarding')
@Controller('onboarding')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OnboardingController {
  constructor(private onboardingService: OnboardingService) {}

  @Post('submit')
  submitProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: SubmitProfileDto,
  ) {
    return this.onboardingService.submitProfile(userId, dto);
  }

  @Get('profile')
  getProfile(@CurrentUser('id') userId: string) {
    return this.onboardingService.getProfile(userId);
  }

  @Post('modules/:categoryId/:moduleId/assess')
  submitModuleAssessment(
    @CurrentUser('id') userId: string,
    @Param('categoryId') categoryId: string,
    @Param('moduleId') moduleId: string,
    @Body('answers') answers: { questionId: string; selectedIndex: number }[],
  ) {
    return this.onboardingService.submitModuleAssessment(userId, categoryId, moduleId, answers);
  }

  @Post('upload-cv')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: join(process.cwd(), 'uploads', 'cv'),
        filename: (_req, file, cb) => {
          const ext = extname(file.originalname);
          cb(null, `${uuid()}${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        const allowed = /pdf|doc|docx|txt/;
        const ext = extname(file.originalname).toLowerCase();
        if (allowed.test(ext)) {
          cb(null, true);
        } else {
          cb(new Error('Only PDF, DOC, DOCX, TXT files allowed'), false);
        }
      },
    }),
  )
  uploadCv(
    @CurrentUser('id') userId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.onboardingService.analyzeCv(userId, file);
  }
}
