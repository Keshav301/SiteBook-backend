import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { sendError } from '../utils/response.js';

export interface AuthPayload {
    userId: string;
    role: 'admin' | 'viewer';
    organizationId: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return sendError(res, 401, 'Unauthorized: Missing or invalid token format');
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return sendError(res, 401, 'Unauthorized: Token not found');
        }

        const decoded = jwt.verify(token, config.JWT_SECRET) as AuthPayload;
        req.user = decoded;

        return next();
    } catch (error) {
        return sendError(res, 401, 'Unauthorized: Invalid or expired token');
    }
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        return sendError(res, 403, 'Forbidden: Admin access required');
    }
    return next();
};