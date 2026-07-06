import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { generateObject } from 'ai';
import { z } from 'zod';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitProfileDto } from './dto/submit-profile.dto';
import { CareersService } from '../careers/careers.service';
import { AiService } from '../ai/ai.service';

const CvAnalysisSchema = z.object({
  strengths: z.array(z.string()),
  skillGaps: z.array(z.string()),
  recommendedRole: z.string(),
  summary: z.string(),
});

@Injectable()
export class OnboardingService {
  constructor(
    private prisma: PrismaService,
    private careersService: CareersService,
    private aiService: AiService,
  ) {}

  async submitProfile(userId: string, dto: SubmitProfileDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const profile = await this.prisma.profile.upsert({
      where: { userId },
      update: {
        careerId: dto.careerId,
        userType: dto.userType,
        experienceLevel: dto.experienceLevel,
        specialization: dto.specialization || null,
        availability: dto.availability,
        assessmentScore: dto.assessmentScore ?? null,
      },
      create: {
        userId,
        careerId: dto.careerId,
        userType: dto.userType,
        experienceLevel: dto.experienceLevel,
        specialization: dto.specialization || null,
        availability: dto.availability,
        assessmentScore: dto.assessmentScore ?? null,
      },
    });

    const defaultModules = [
      { id: '1', title: 'Introducción', status: 'in-progress', description: 'Conceptos fundamentales' },
      { id: '2', title: 'Fundamentos', status: 'blocked', description: 'Conocimientos básicos de la carrera' },
      { id: '3', title: 'Práctica', status: 'blocked', description: 'Aplicación práctica' },
      { id: '4', title: 'Avanzado', status: 'blocked', description: 'Temas avanzados' },
    ];

    const learningPath = await this.prisma.learningPath.upsert({
      where: { profileId: profile.id },
      update: { modules: defaultModules },
      create: { profileId: profile.id, modules: defaultModules },
    });

    return { profile, learningPath };
  }

  async getProfile(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { learningPath: true, career: true },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async submitModuleAssessment(
    userId: string,
    categoryId: string,
    moduleId: string,
    answers: { questionId: string; selectedIndex: number }[],
  ) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { learningPath: true },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    if (!profile.learningPath) throw new NotFoundException('Learning path not found');

    const questions = await this.careersService.getModuleQuestions(categoryId, moduleId);
    let correct = 0;
    for (const answer of answers) {
      const q = questions.find(q => q.id === answer.questionId);
      if (q && q.correctAnswer === answer.selectedIndex) correct++;
    }
    const total = questions.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    const currentModules: any[] = profile.learningPath.modules as any[];
    const updatedModules = currentModules.map(m => {
      if (m.id === moduleId) {
        return { ...m, status: 'completed', score };
      }
      return m;
    });

    let nextUnlocked = false;
    if (score >= 80) {
      const currentIndex = currentModules.findIndex(m => m.id === moduleId);
      if (currentIndex !== -1 && currentIndex < currentModules.length - 1) {
        const nextModule = updatedModules[currentIndex + 1];
        if (nextModule.status === 'blocked') {
          updatedModules[currentIndex + 1] = { ...nextModule, status: 'in-progress' };
          nextUnlocked = true;
        }
      }
    }

    await this.prisma.learningPath.update({
      where: { profileId: profile.id },
      data: { modules: updatedModules },
    });

    return { score, correct, total, passed: score >= 80, nextUnlocked };
  }

  async analyzeCv(userId: string, file: Express.Multer.File) {
    const fs = await import('fs/promises');
    const fileBuffer = await fs.readFile(file.path);

    let text: string;
    if (file.mimetype === 'application/pdf') {
      const { PDFParse } = await import('pdf-parse');
      const parser = new PDFParse({ data: fileBuffer });
      const pdfData = await parser.getText();
      text = pdfData.text;
    } else {
      text = fileBuffer.toString('utf-8');
    }

    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { career: true },
    });

    const careerName = profile?.career?.name || 'la carrera seleccionada';

    const cvUrl = `/uploads/cv/${file.filename}`;

    const { object: analysis } = await generateObject({
      model: this.aiService.getModel(),
      schema: CvAnalysisSchema,
      prompt: `Analiza el siguiente currículum vitae para un estudiante/profesional de **${careerName}**.

Extrae:
- strengths: fortalezas principales del candidato relevantes para la carrera
- skillGaps: habilidades faltantes o áreas de mejora para destacar en la carrera
- recommendedRole: el rol o especialización más adecuado dentro de la carrera según su perfil
- summary: resumen ejecutivo del perfil en 2-3 oraciones

Currículum:
${text.slice(0, 8000)}`,
    });

    await this.prisma.profile.update({
      where: { userId },
      data: { cvUrl },
    });

    return { cvUrl, analysis };
  }
}
