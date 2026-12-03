import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { initialQuests } from './initial-quests.js';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });

export async function initDatabase() {
  const count = await prisma.quest.count();

  if (count === 0) {
    for (const quest of initialQuests) {
      const { id, ...questData } = quest;
      await prisma.quest.create({
        data: questData,
      });
    }
    console.log('✅ Початкові квести завантажено в PostgreSQL');
  }
}
