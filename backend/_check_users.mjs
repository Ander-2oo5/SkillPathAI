import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
try {
  const users = await p.user.findMany({ take: 10, select: { id: true, email: true, name: true } });
  console.log('Users found:', users.length);
  console.log(JSON.stringify(users, null, 2));
} catch (e) {
  console.error('Error:', e.message);
} finally {
  await p.$disconnect();
}
