import { Injectable, NotFoundException } from '@nestjs/common';
import { generateObject } from 'ai';
import { AiService } from '../ai.service';
import { PrismaService } from '../../prisma/prisma.service';
import { LearningPathSchema } from './learning-path.schema';

@Injectable()
export class PlanService {
  constructor(
    private aiService: AiService,
    private prisma: PrismaService,
  ) {}

  async generate(userId: string, wrongQuestionIds: string[]) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { career: true, learningPath: true },
    });
    if (!profile) throw new NotFoundException('Perfil no encontrado');
    if (!profile.career) throw new NotFoundException('Carrera no encontrada en el perfil');

    const wrongQuestions = await this.prisma.assessmentQuestion.findMany({
      where: { id: { in: wrongQuestionIds } },
    });

    const wrongTopics = wrongQuestions.map(q => q.question).join('\n- ');

    const prompt = `Genera una ruta de aprendizaje estructurada para un usuario que estudia **${profile.career.name}** con nivel **${profile.experienceLevel || 'principiante'}**.

El usuario tuvo dificultades con estas preguntas del test técnico:
- ${wrongTopics || 'Ninguna en particular, desea un plan completo cubriendo todos los fundamentos.'}

La ruta debe tener entre 4 y 8 módulos que cubran desde fundamentos hasta temas avanzados.
Cada módulo debe incluir:
- lessons: arreglo de lecciones con notas teóricas (notes) y un ejemplo práctico (practicalExample) con su título (exampleTitle)
- flashcards: tarjetas de repaso con pregunta y respuesta
- quiz: preguntas de opción múltiple con su respuesta correcta y explicación
- tasks: tareas prácticas diarias

Distribuye los módulos en orden progresivo de dificultad. Usa siempre español.`;

    const { object } = await generateObject({
      model: this.aiService.getModel(),
      schema: LearningPathSchema,
      prompt,
    });

    const savedPath = await this.prisma.learningPath.upsert({
      where: { profileId: profile.id },
      update: { modules: object.modules as any },
      create: { profileId: profile.id, modules: object.modules as any },
    });

    return savedPath;
  }
}
