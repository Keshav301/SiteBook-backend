import type { Request, Response } from 'express';
import * as visitorService from './visitor.service.js';
import { sendSuccess, sendError } from '../../core/utils/response.js';

export const checkInVisitor = async (req: Request, res: Response) => {
    try {
        const organizationId = req.user?.organizationId as string;

        const visitor = await visitorService.createVisitorRecord({
            ...req.body,
            organizationId,
        });

        return sendSuccess(res, 201, visitor, 'Visitor checked in successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to check in visitor', error);
    }
};

export const checkOutVisitor = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const organizationId = req.user?.organizationId as string;

        const visitor = await visitorService.markVisitorCheckedOut(id, organizationId);

        if (!visitor) {
            return sendError(res, 404, 'Visitor not found or unauthorized');
        }

        return sendSuccess(res, 200, visitor, 'Visitor checked out successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to check out visitor', error);
    }
};

export const updateVisitor = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const organizationId = req.user?.organizationId as string;

        const visitor = await visitorService.updateVisitorRecord(id, organizationId, req.body);

        if (!visitor) {
            return sendError(res, 404, 'Visitor not found or unauthorized');
        }

        return sendSuccess(res, 200, visitor, 'Visitor updated successfully');
    } catch (error) {
        return sendError(res, 500, 'Failed to update visitor', error);
    }
};