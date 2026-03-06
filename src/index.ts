import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './auth/auth.routes';
import billingRoutes from './billing/billing.routes';
import templatesRoutes from './templates/templates.routes';
import aiRoutes from './ai/ai.routes';
import scheduleRoutes from './schedule/schedule.routes';
import logsRoutes from './logs/logs.routes';
import anthropometryRoutes from './anthropometry/anthropometry.routes';
import hydrationRoutes from './hydration/hydration.routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware para o webhook do Stripe (precisa do body bruto para validação da assinatura)
app.use('/billing/webhooks/stripe', express.raw({ type: 'application/json' }));

// Middleware padrão para JSON
app.use(express.json());

// Rotas
app.use('/auth', authRoutes);
app.use('/billing', billingRoutes);
app.use('/templates', templatesRoutes);
app.use('/ai', aiRoutes);
app.use('/schedule', scheduleRoutes);
app.use('/logs', logsRoutes);
app.use('/anthropometry', anthropometryRoutes);
app.use('/hydration', hydrationRoutes);

// Rota de teste para o middleware checkPlan
import { authenticate } from './middlewares/authenticate';
import { checkPlan } from './middlewares/checkPlan';

app.get('/pro-feature', authenticate, checkPlan('advanced_analytics'), (req, res) => {
  res.json({ message: 'Você acessou um recurso Pro!' });
});

app.listen(port, () => {
  console.log(`Servidor Workout App rodando na porta ${port}`);
});
