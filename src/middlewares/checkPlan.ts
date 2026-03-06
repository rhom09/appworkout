import { Request, Response, NextFunction } from 'express';

const PLAN_FEATURES = {
  full_history: ['PRO'],
  advanced_analytics: ['PRO'],
  unlimited_ai: ['PRO'],
  edit_ai_plan: ['PRO'],
  unlimited_anthropometry: ['PRO'],
};

export function checkPlan(feature: keyof typeof PLAN_FEATURES) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Usuário não autenticado.',
        code: 'UNAUTHORIZED',
        status: 401,
      });
    }

    if (PLAN_FEATURES[feature].includes(req.user.plan_type)) {
      return next();
    }

    return res.status(403).json({
      error: 'Recurso disponível apenas no plano Pro.',
      code: 'PLAN_UPGRADE_REQUIRED',
      feature,
      status: 403,
    });
  };
}
