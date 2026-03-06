import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { signupSchema, signinSchema } from './auth.validators';

const prisma = new PrismaClient();

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = signupSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'E-mail já cadastrado.', code: 'EMAIL_IN_USE', status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        plan_type: 'FREE',
      },
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, plan_type: user.plan_type },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: (process.env.JWT_EXPIRES_IN as any) || '30d' }
    );

    const { password: _, ...userWithoutPassword } = user;

    return res.status(201).json({ token, user: userWithoutPassword });

  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Dados de entrada inválidos.', code: 'VALIDATION_ERROR', details: error.errors, status: 400 });
    }
    console.error(error);
    return res.status(500).json({ error: 'Erro interno do servidor.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};

export const signin = async (req: Request, res: Response) => {
  try {
    const { email, password } = signinSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas.', code: 'INVALID_CREDENTIALS', status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciais inválidas.', code: 'INVALID_CREDENTIALS', status: 401 });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, plan_type: user.plan_type },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: (process.env.JWT_EXPIRES_IN as any) || '30d' }
    );

    const { password: _, ...userWithoutPassword } = user;

    return res.status(200).json({ token, user: userWithoutPassword });

  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Dados de entrada inválidos.', code: 'VALIDATION_ERROR', details: error.errors, status: 400 });
    }
    console.error(error);
    return res.status(500).json({ error: 'Erro interno do servidor.', code: 'INTERNAL_SERVER_ERROR', status: 500 });
  }
};
