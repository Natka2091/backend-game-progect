import { Elysia } from 'elysia';
import { node } from '@elysiajs/node';
import { cors } from '@elysiajs/cors';

import { initDatabase } from './db/database.js';
import { questController } from './controllers/quest.controller.js';
import { orderController } from './controllers/order.controller.js';

const PORT = 1000;

await initDatabase();

const app = new Elysia({ adapter: node() })
  .use(cors())
  .use(questController)
  .use(orderController)
  .listen(PORT, ({ hostname, port }) => {
    console.log(`Elysia server running at http://${hostname}:${port}`);
  });