import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getSchedule = async (req: Request, res: Response) => {
  const user = req.user;
  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const schedule = await prisma.userWorkoutSchedule.findMany({
      where: { user_id: user.id },
      include: {
        template: {
          include: {
            exercises: {
              include: { exercise: true }
            }
          }
        }
      },
      orderBy: { day_of_week: 'asc' }
    });

    return res.status(200).json(schedule);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar cronograma', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const upsertSchedule = async (req: Request, res: Response) => {
  const user = req.user;
  const { template_id, day_of_week } = req.body;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const schedule = await prisma.userWorkoutSchedule.upsert({
      where: {
        user_id_day_of_week: {
          user_id: user.id,
          day_of_week: Number(day_of_week)
        }
      },
      update: { template_id },
      create: {
        user_id: user.id,
        template_id,
        day_of_week: Number(day_of_week)
      }
    });

    return res.status(200).json(schedule);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao atualizar cronograma', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const deleteSchedule = async (req: Request, res: Response) => {
  const user = req.user;
  const { day_of_week } = req.params;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    await prisma.userWorkoutSchedule.delete({
      where: {
        user_id_day_of_week: {
          user_id: user.id,
          day_of_week: Number(day_of_week)
        }
      }
    });

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao remover treino do cronograma', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
