import { Elysia, t } from 'elysia';
import { questService } from '../services/quest.service';

export const questController = new Elysia({prefix: '/quests'})

.get('/', async () => {
    return await questService.getAllQuests();
})

.get('/:slug', async ({params: { slug }, set }) => {
    const quest = await questService.getQuestBySlug(slug);

    if (!quest) {
        set.status = 404;
        return { error: `Quest with slug '${slug}' not found` };
        }
    return quest;
    }, {
        params: t.Object({
        slug: t.String()
        })
})

.get('/id/:id', async ({params: { id }, set }) => {
    const quest = await questService.getQuestById(Number(id));

    if (!quest) {
      set.status = 404;
      return { error: `Quest with ID '${id}' not found` }; 
    }
    return quest;
    }, {
        params: t.Object({
        id: t.String()
        })
  });