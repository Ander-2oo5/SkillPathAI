import { z } from 'zod';

export const FlashcardSchema = z.object({
  id: z.number(),
  question: z.string(),
  answer: z.string(),
});

export const LessonNoteSchema = z.object({
  title: z.string(),
  content: z.string(),
});

export const LessonSchema = z.object({
  title: z.string(),
  notes: z.array(LessonNoteSchema),
  practicalExample: z.string(),
  exampleTitle: z.string(),
});

export const QuizQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()),
  correctAnswer: z.number(),
  explanation: z.string(),
});

export const DailyTaskSchema = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
  category: z.string(),
});

export const ModuleSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(['completed', 'in-progress', 'blocked']),
  description: z.string(),
  lessons: z.array(LessonSchema).optional(),
  flashcards: z.array(FlashcardSchema).optional(),
  quiz: z.array(QuizQuestionSchema).optional(),
  tasks: z.array(DailyTaskSchema).optional(),
});

export const LearningPathSchema = z.object({
  modules: z.array(ModuleSchema).min(1).max(12),
});

export type LearningPathType = z.infer<typeof LearningPathSchema>;
