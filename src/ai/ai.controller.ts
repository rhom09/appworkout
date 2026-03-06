import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { generatePlan } from '../services/geminiService';

const prisma = new PrismaClient();

export const getAIProfile = async (req: Request, res: Response) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
  }

  try {
    const profile = await prisma.aIProfile.findUnique({
      where: { user_id: user.id },
    });

    if (!profile) {
      return res.status(404).json({ error: 'Perfil de IA não encontrado.', code: 'NOT_FOUND', status: 404 });
    }

    return res.status(200).json(profile);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar perfil de IA.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const generateAIPlan = async (req: Request, res: Response) => {
  const user = req.user;
  const { goal, level, days_per_week, session_minutes, available_equipment, injuries } = req.body;

  if (!user) {
    return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
  }

  try {
    // 1. Verificar: se plan_type=FREE e já existe AIProfile → retornar 403 PLAN_UPGRADE_REQUIRED
    if (user.plan_type === 'FREE') {
      const existingProfile = await prisma.aIProfile.findUnique({ where: { user_id: user.id } });
      if (existingProfile) {
        return res.status(403).json({
          error: 'Recurso disponível apenas no plano Pro.',
          code: 'PLAN_UPGRADE_REQUIRED',
          feature: 'unlimited_ai',
          status: 403,
        });
      }
    }

    // 2. Buscar todos os exercícios do banco (id, name, muscle_group)
    const exercises = await prisma.exercise.findMany({
      select: { id: true, name: true, muscle_group: true },
    });

    // 3. Chamar geminiService.generatePlan()
    const aiPlan = await generatePlan({
      goal,
      level,
      days_per_week,
      session_minutes,
      available_equipment,
      injuries,
      exercises,
    });

    // 4. Criar WorkoutTemplate(s) com ai_generated:true, user_id preenchido
    // 5. Criar UserWorkoutSchedule automaticamente
    // 6. Upsert AIProfile
    // Usar transação para garantir consistência
    const result = await prisma.$transaction(async (tx) => {
      // Upsert AIProfile
      const profile = await tx.aIProfile.upsert({
        where: { user_id: user.id },
        update: { goal, level, days_per_week, session_minutes, available_equipment, injuries },
        create: { user_id: user.id, goal, level, days_per_week, session_minutes, available_equipment, injuries },
      });

      // Limpar agendamentos e templates de IA antigos (opcional, mas recomendado para manter limpo)
      const oldTemplates = await tx.workoutTemplate.findMany({
        where: { user_id: user.id, ai_generated: true },
        select: { id: true },
      });
      const oldTemplateIds = oldTemplates.map((t) => t.id);
      
      await tx.userWorkoutSchedule.deleteMany({ where: { user_id: user.id } });
      await tx.workoutTemplate.deleteMany({ where: { id: { in: oldTemplateIds } } });

      const createdTemplates = [];

      for (const workout of aiPlan.workouts) {
        const template = await tx.workoutTemplate.create({
          data: {
            name: workout.name,
            description: aiPlan.description,
            level: level as any,
            goal: goal as any,
            ai_generated: true,
            user_id: user.id,
            exercises: {
              create: workout.exercises.map((ex, index) => ({
                exercise_id: ex.exercise_id,
                order: index + 1,
                sets: ex.sets,
                reps: ex.reps,
                rest_seconds: ex.rest_seconds,
              })),
            },
          },
        });

        createdTemplates.push(template);

        // Criar agendamento
        await tx.userWorkoutSchedule.create({
          data: {
            user_id: user.id,
            template_id: template.id,
            day_of_week: workout.day_of_week,
          },
        });
      }

      return { profile, templates: createdTemplates };
    });

    return res.status(201).json({
      message: 'Plano de treino gerado com sucesso!',
      plan_name: aiPlan.plan_name,
      description: aiPlan.description,
      ...result,
    });

  } catch (error: any) {
    console.error('Erro ao gerar plano de IA:', error);
    return res.status(500).json({
      error: 'Erro ao gerar plano de treino personalizado.',
      code: 'AI_GENERATION_ERROR',
      status: 500,
    });
  }
};
