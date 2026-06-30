import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitProfileDto } from './dto/submit-profile.dto';

@Injectable()
export class OnboardingService {
  constructor(private prisma: PrismaService) {}

  async submitProfile(userId: string, dto: SubmitProfileDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const profile = await this.prisma.profile.upsert({
      where: { userId },
      update: {
        userType: dto.userType,
        experienceLevel: dto.experienceLevel,
        specialization: dto.specialization || null,
        availability: dto.availability,
        assessmentScore: dto.assessmentScore ?? null,
      },
      create: {
        userId,
        userType: dto.userType,
        experienceLevel: dto.experienceLevel,
        specialization: dto.specialization || null,
        availability: dto.availability,
        assessmentScore: dto.assessmentScore ?? null,
      },
    });

    const defaultModules = [
      { id: '1', title: 'Introducción', status: 'completed', description: 'Conceptos fundamentales' },
      { id: '2', title: 'Fundamentos', status: 'in-progress', description: 'Conocimientos básicos de la carrera' },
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
      include: { learningPath: true },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }
}
