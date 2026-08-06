import { type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../users/user.model.js';
import '../organizations/organization.model.js';
import { config } from '../../core/config.js';
import { sendSuccess, sendError } from '../../core/utils/response.js';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return sendError(res, 401, 'Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return sendError(res, 401, 'Invalid credentials');
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
                organizationId: user.organizationId
            },
            config.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return sendSuccess(res, 200, { token }, 'Login successful');
    } catch (error) {
        return sendError(res, 500, 'Login failed', error);
    }
};

export const getMe = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return sendError(res, 401, 'Not authenticated');
        }

        const user = await User.findById(req.user.userId)
            .select('-passwordHash')
            .populate('organizationId', 'name');

        if (!user) {
            return sendError(res, 404, 'User not found');
        }

        return sendSuccess(res, 200, user);
    } catch (error) {
        return sendError(res, 500, 'Failed to fetch user', error);
    }
};