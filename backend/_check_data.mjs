import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
try {
  const cats = await p.careerCategory.count();
  const careers = await p.career.count();
  const specs = await p.specialization.count();
  const questions = await p.assessmentQuestion.count();
  const users = await p.user.count();
  console.log({ categories: cats, careers, specializations: specs, questions, users });
} catch (e) {
  console.error('Error:', e.message);
} finally {
  await p.$disconnect();
}
