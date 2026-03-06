import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createAnthropometry = async (req: Request, res: Response) => {
  const user = req.user;
  const { weight, height, hip, abdomen, shoulder, left_arm, right_arm, left_thigh, right_thigh } = req.body;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    if (user.plan_type === 'FREE') {
      const count = await prisma.anthropometry.count({ where: { user_id: user.id } });
      if (count >= 3) {
        return res.status(403).json({
          error: 'Recurso disponível apenas no plano Pro.',
          code: 'PLAN_UPGRADE_REQUIRED',
          feature: 'unlimited_anthropometry',
          status: 403
        });
      }
    }

    const record = await prisma.anthropometry.create({
      data: {
        user_id: user.id,
        weight,
        height,
        hip,
        abdomen,
        shoulder,
        left_arm,
        right_arm,
        left_thigh,
        right_thigh
      }
    });

    return res.status(201).json(record);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao registrar medidas', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const getAnthropometry = async (req: Request, res: Response) => {
  const user = req.user;
  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const records = await prisma.anthropometry.findMany({
      where: { user_id: user.id },
      orderBy: { recorded_at: 'desc' }
    });

    return res.status(200).json(records);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar histórico antropométrico', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
