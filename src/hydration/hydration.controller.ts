import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const getTodayDate = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

export const getTodayHydration = async (req: Request, res: Response) => {
  const user = req.user;
  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const today = getTodayDate();
    let record = await prisma.hydrationTracker.findUnique({
      where: {
        user_id_recorded_at: {
          user_id: user.id,
          recorded_at: today
        }
      }
    });

    if (!record) {
      record = await prisma.hydrationTracker.create({
        data: {
          user_id: user.id,
          recorded_at: today,
          estimated_volume: 2500, // Padrão
          consumed_volume: 0
        }
      });
    }

    return res.status(200).json(record);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar hidratação do dia', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const upsertGoal = async (req: Request, res: Response) => {
  const user = req.user;
  const { estimated_volume } = req.body;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const today = getTodayDate();
    const record = await prisma.hydrationTracker.upsert({
      where: {
        user_id_recorded_at: {
          user_id: user.id,
          recorded_at: today
        }
      },
      update: { estimated_volume },
      create: {
        user_id: user.id,
        recorded_at: today,
        estimated_volume,
        consumed_volume: 0
      }
    });

    return res.status(200).json(record);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao atualizar meta de hidratação', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const addHydration = async (req: Request, res: Response) => {
  const user = req.user;
  const { amount } = req.body;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const today = getTodayDate();
    const record = await prisma.hydrationTracker.update({
      where: {
        user_id_recorded_at: {
          user_id: user.id,
          recorded_at: today
        }
      },
      data: {
        consumed_volume: { increment: amount }
      }
    });

    return res.status(200).json(record);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao adicionar hidratação', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
