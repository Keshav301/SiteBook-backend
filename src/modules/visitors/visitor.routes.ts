import { Router } from 'express';
import { checkInVisitor, checkOutVisitor, updateVisitor, getVisitors, getVisitorSummary } from './visitor.controller.js';
import { validate } from '../../core/middlewares/validate.js';
import { requireAuth } from '../../core/middlewares/requireAuth.js';
import {
    checkInVisitorSchema,
    checkOutVisitorSchema,
    updateVisitorSchema,
    getVisitorsQuerySchema
} from './visitor.schema.js';

const router = Router();

router.use(requireAuth);

router.post('/', validate(checkInVisitorSchema), checkInVisitor);
router.get('/summary', getVisitorSummary);
router.get('/', validate(getVisitorsQuerySchema), getVisitors);
router.post('/:id/check-out', validate(checkOutVisitorSchema), checkOutVisitor);
router.patch('/:id', validate(updateVisitorSchema), updateVisitor);

export default router;