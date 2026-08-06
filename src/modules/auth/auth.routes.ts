import { Router } from 'express';
import { login, getMe } from './auth.controller.js';
import { validate } from '../../core/middlewares/validate.js';
import { requireAuth } from '../../core/middlewares/requireAuth.js';
import { loginSchema } from './auth.schema.js';

const router = Router();

router.post('/login', validate(loginSchema), login);
router.get('/me', requireAuth, getMe);

export default router;