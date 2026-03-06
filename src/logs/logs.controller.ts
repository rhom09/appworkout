import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { calcACWR, weeklyVolumeByMuscle, loadProgressionByExercise } from '../utils/analytics';

const prisma = new PrismaClient();

export const createLog = async (req: Request, res: Response) => {
  const user = req.user;
  const { template_id, tired_level, notes, duration_minutes, exercise_logs } = req.body;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const log = await prisma.workoutLog.create({
      data: {
        user_id: user.id,
        template_id,
        tired_level,
        notes,
        duration_minutes,
        exerciseLogs: {
          create: exercise_logs.map((el: any) => ({
            exercise_id: el.exercise_id,
            sets_done: el.sets_done,
            reps_done: el.reps_done,
            load_kg: el.load_kg
          }))
        }
      },
      include: { exerciseLogs: true }
    });

    return res.status(201).json(log);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao registrar treino', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const getLogs = async (req: Request, res: Response) => {
  const user = req.user;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    let where: any = { user_id: user.id };

    if (user.plan_type === 'FREE') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      where.executed_at = { gte: sevenDaysAgo };
    }

    const logs = await prisma.workoutLog.findMany({
      where,
      include: {
        exerciseLogs: { include: { exercise: true } },
        template: true
      },
      orderBy: { executed_at: 'desc' },
      skip,
      take: limit
    });

    return res.status(200).json(logs);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar histórico', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const getSummary = async (req: Request, res: Response) => {
  const user = req.user;
  if (!user) return res.status(401).json({ error: 'Não autorizado', code: 'UNAUTHORIZED', status: 401 });

  try {
    const allLogs = await prisma.workoutLog.findMany({
      where: { user_id: user.id },
      include: {
        exerciseLogs: { include: { exercise: true } }
      },
      orderBy: { executed_at: 'desc' }
    });

    // Mapear para o formato esperado pelo analytics (snake_case para camelCase)
    const mappedLogs = allLogs.map((log: any) => ({
      ...log,
      exercise_logs: log.exerciseLogs
    }));

    if (user.plan_type === 'FREE') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const recentLogs = mappedLogs.filter(log => new Date(log.executed_at) >= sevenDaysAgo);
      
      return res.status(200).json({
        weekly_volume: weeklyVolumeByMuscle(recentLogs as any)
      });
    }

    const acwr = calcACWR(mappedLogs as any);
    const weeklyVolume = weeklyVolumeByMuscle(mappedLogs as any);
    
    let progression: any[] = [];
    if (mappedLogs.length > 0 && mappedLogs[0].exercise_logs.length > 0) {
      const exerciseId = mappedLogs[0].exercise_logs[0].exercise_id;
      progression = loadProgressionByExercise(exerciseId, mappedLogs);
    }

    return res.status(200).json({
      acwr,
      weekly_volume: weeklyVolume,
      progression
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao gerar resumo', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
