import { Injectable } from '@nestjs/common';
import { generateObject } from 'ai';
import { z } from 'zod';
import { AiService } from '../ai.service';
import { GenerateQuestionsDto } from './assessment.dto';

const QuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctAnswer: z.number().min(0).max(3),
  explanation: z.string(),
  difficulty: z.enum(['basic', 'intermediate', 'advanced']),
});

const QuestionsSchema = z.object({
  questions: z.array(QuestionSchema),
});

@Injectable()
export class AssessmentService {
  constructor(private aiService: AiService) {}

  async generateQuestions(dto: GenerateQuestionsDto) {
    const level = dto.experienceLevel || 'principiante';

    let context = '';
    if (dto.cvStrengths?.length || dto.cvSkillGaps?.length) {
      context = `
Basado en el análisis del CV del usuario:
- Fortalezas: ${dto.cvStrengths?.join(', ') || 'No especificadas'}
- Habilidades faltantes: ${dto.cvSkillGaps?.join(', ') || 'No especificadas'}
${dto.cvSummary ? `- Resumen: ${dto.cvSummary}` : ''}

Las preguntas deben evaluar tanto las fortalezas como las áreas de mejora identificadas.`;
    }

    const prompt = `Genera ${dto.count || 5} preguntas de opción múltiple para un test técnico de **${dto.careerId}** (categoría: ${dto.categoryId}) con nivel **${level}**.

Cada pregunta debe tener:
- 4 opciones de respuesta
- La respuesta correcta (índice 0-3)
- Una explicación breve de por qué es correcta
- Dificultad (basic, intermediate, advanced)

Distribuye las preguntas entre dificultad básica, intermedia y avanzada. Usa siempre español.
${context}`;

    const { object } = await generateObject({
      model: this.aiService.getModel(),
      schema: QuestionsSchema,
      prompt,
    });

    return object.questions;
  }
}
