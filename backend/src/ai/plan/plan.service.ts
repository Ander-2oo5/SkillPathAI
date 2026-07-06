import { Injectable, NotFoundException } from '@nestjs/common';
import { generateText } from 'ai';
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

Devuelve SOLO un JSON válido con esta estructura exacta (sin markdown):
{
  "modules": [
    {
      "id": "mod-1",
      "title": "Nombre del módulo",
      "status": "blocked",
      "description": "Descripción del módulo",
      "lessons": [
        {
          "title": "Nombre de la lección",
          "notes": [{ "title": "Título de nota", "content": "Contenido teórico" }],
          "practicalExample": "Ejemplo práctico detallado",
          "exampleTitle": "Título del ejemplo"
        }
      ],
      "flashcards": [
        { "id": 1, "question": "Pregunta", "answer": "Respuesta" }
      ],
      "quiz": [
        {
          "id": "quiz-1",
          "question": "Pregunta",
          "options": ["op1", "op2", "op3", "op4"],
          "correctAnswer": 0,
          "explanation": "Explicación"
        }
      ],
      "tasks": [
        { "id": 1, "title": "Tarea", "completed": false, "category": "practice" }
      ]
    }
  ]
}

La ruta debe tener entre 4 y 8 módulos. Distribuye en orden progresivo de dificultad. Usa siempre español.`;

    const { text } = await generateText({
      model: this.aiService.getModel(),
      prompt,
    });

    const jsonStr = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const parsed = JSON.parse(jsonStr);
    const validated = LearningPathSchema.parse(parsed);

    const savedPath = await this.prisma.learningPath.upsert({
      where: { profileId: profile.id },
      update: { modules: validated.modules as any },
      create: { profileId: profile.id, modules: validated.modules as any },
    });

    return savedPath;
  }
}
