import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const listGlobalTemplates = async (req: Request, res: Response) => {
  const { level, goal } = req.query;

  try {
    const templates = await prisma.workoutTemplate.findMany({
      where: {
        user_id: null,
        ...(level && { level: level as any }),
        ...(goal && { goal: goal as any }),
      },
      include: {
        exercises: {
          include: {
            exercise: true,
          },
        },
      },
    });

    return res.status(200).json(templates);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao listar templates globais.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const listMyTemplates = async (req: Request, res: Response) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
  }

  try {
    const templates = await prisma.workoutTemplate.findMany({
      where: {
        user_id: user.id,
        ai_generated: true,
      },
      include: {
        exercises: {
          include: {
            exercise: true,
          },
        },
      },
    });

    return res.status(200).json(templates);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao listar seus templates.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const getTemplateDetails = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const template = await prisma.workoutTemplate.findUnique({
      where: { id: id as string },
      include: {
        exercises: {
          orderBy: { order: 'asc' },
          include: {
            exercise: true,
          },
        },
      },
    });

    if (!template) {
      return res.status(404).json({ error: 'Template não encontrado.', code: 'NOT_FOUND', status: 404 });
    }

    return res.status(200).json(template);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar detalhes do template.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const updateTemplate = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, level, goal } = req.body;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
  }

  try {
    const template = await prisma.workoutTemplate.findUnique({ where: { id: id as string } });

    if (!template) {
      return res.status(404).json({ error: 'Template não encontrado.', code: 'NOT_FOUND', status: 404 });
    }

    if (template.user_id !== user.id) {
      return res.status(403).json({ error: 'Você só pode editar seus próprios templates.', code: 'FORBIDDEN', status: 403 });
    }

    const updatedTemplate = await prisma.workoutTemplate.update({
      where: { id: id as string },
      data: {
        name,
        description,
        level,
        goal,
      },
    });

    return res.status(200).json(updatedTemplate);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao atualizar template.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const deleteTemplate = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
  }

  try {
    const template = await prisma.workoutTemplate.findUnique({ where: { id: id as string } });

    if (!template) {
      return res.status(404).json({ error: 'Template não encontrado.', code: 'NOT_FOUND', status: 404 });
    }

    if (template.user_id !== user.id) {
      return res.status(403).json({ error: 'Você só pode remover seus próprios templates.', code: 'FORBIDDEN', status: 403 });
    }

    await prisma.workoutTemplate.delete({ where: { id: id as string } });

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao remover template.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
