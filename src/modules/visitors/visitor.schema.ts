import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const checkInVisitorSchema = z.object({
    body: z.object({
        fullName: z.string().min(1, 'Full name is required'),
        company: z.string().min(1, 'Company is required'),
        hostId: z.string().regex(objectIdRegex, 'Invalid host ID format'),
        purpose: z.string().min(1, 'Purpose is required'),
        badgeNumber: z.string().min(1, 'Badge number is required'),
    }),
});

export const updateVisitorSchema = z.object({
    params: z.object({
        id: z.string().regex(objectIdRegex, 'Invalid visitor ID format'),
    }),
    body: z.object({
        fullName: z.string().min(1).optional(),
        company: z.string().min(1).optional(),
        hostId: z.string().regex(objectIdRegex).optional(),
        purpose: z.string().min(1).optional(),
        badgeNumber: z.string().min(1).optional(),
        checkInTime: z.string().datetime().optional(),
        checkOutTime: z.string().datetime().nullable().optional(),
    }),
});

export const getVisitorsQuerySchema = z.object({
    query: z.object({
        q: z.string().optional(),
        status: z.enum(['active', 'completed']).optional(),
        hostId: z.string().regex(objectIdRegex).optional(),
        page: z.coerce.number().min(1).optional().default(1),
        limit: z.coerce.number().min(1).max(100, 'Limit cannot exceed 100').optional().default(10),
    }),
});

export const checkOutVisitorSchema = z.object({
    params: z.object({
        id: z.string().regex(objectIdRegex, 'Invalid visitor ID format'),
    }),
});