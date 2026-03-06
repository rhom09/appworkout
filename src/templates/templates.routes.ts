import { Router } from 'express';
import { listGlobalTemplates, listMyTemplates, getTemplateDetails, updateTemplate, deleteTemplate } from './templates.controller';
import { authenticate } from '../middlewares/authenticate';
import { checkPlan } from '../middlewares/checkPlan';

const router = Router();

router.get('/', authenticate, listGlobalTemplates);
router.get('/my', authenticate, listMyTemplates);
router.get('/:id', authenticate, getTemplateDetails);
router.put('/:id', authenticate, checkPlan('edit_ai_plan'), updateTemplate);
router.delete('/:id', authenticate, deleteTemplate);

export default router;
