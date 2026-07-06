import { Injectable } from '@nestjs/common';
import { generateText } from 'ai';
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

Devuelve SOLO un JSON válido con esta estructura exacta (sin markdown, sin explicaciones adicionales):
{
  "questions": [
    {
      "id": "q1",
      "question": "texto de la pregunta",
      "options": ["opcion1", "opcion2", "opcion3", "opcion4"],
      "correctAnswer": 0,
      "explanation": "explicacion breve",
      "difficulty": "basic"
    }
  ]
}

Cada pregunta debe tener 4 opciones. difficulty puede ser "basic", "intermediate" o "advanced".
Distribuye las preguntas entre dificultad básica, intermedia y avanzada. Usa siempre español.
${context}`;

    const { text } = await generateText({
      model: this.aiService.getModel(),
      prompt,
    });

    const jsonStr = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const parsed = JSON.parse(jsonStr);
    const validated = QuestionsSchema.parse(parsed);
    return validated.questions;
  }
}
