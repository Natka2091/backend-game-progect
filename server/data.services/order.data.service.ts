import { prisma } from '../db/database.js';

export type Order = {
  id: string;
  questId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  participants: number;
};

export const orderDataService = {
  async getAllOrders(): Promise<Order[]> {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return orders.map((order) => ({
      ...order,
      questId: String(order.questId),
    }));
  },

  async createNewOrder(newOrder: Order): Promise<void> {
    await prisma.order.create({
      data: {
        id: newOrder.id || undefined,
        questId: Number(newOrder.questId),
        date: newOrder.date,
        time: newOrder.time,
        name: newOrder.name,
        phone: newOrder.phone,
        email: newOrder.email,
        participants: Number(newOrder.participants),
      },
    });
  },
};
