import { questDataService } from "../data.services/quest.data.service.js";
import type { Quest } from "../db/initial-quests.js";

export const questService = {
  async getAllQuests(): Promise<Quest[]> {
    return await questDataService.getAllQuests();
  },

  async getQuestBySlug(slug: string): Promise<Quest | null> {
    return (await questDataService.getQuestBySlug(slug)) ?? null;
  },

  async getQuestById(id: number): Promise<Quest | null> {
    return (await questDataService.getQuestById(id)) ?? null;
  }
};
