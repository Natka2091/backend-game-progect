import { prisma } from '../db/database.js';
import type { Quest } from '../db/initial-quests.js';

export const questDataService = {
  async getAllQuests(): Promise<Quest[]> {
    return prisma.quest.findMany({
      orderBy: { id: 'asc' },
    });
  },

  async getQuestById(id: number): Promise<Quest | null> {
    return prisma.quest.findUnique({
      where: { id },
    });
  },

  async getQuestBySlug(slug: string): Promise<Quest | null> {
    return prisma.quest.findUnique({
      where: { slug },
    });
  },
};
