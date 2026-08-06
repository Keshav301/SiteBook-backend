import { z } from 'zod';
import { type Request, type Response, type NextFunction } from 'express';

export const validate = (schema: z.ZodTypeAny) =>
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const validatedData = await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params,
            }) as any;
            req.body = validatedData.body;
            req.query = validatedData.query;
            req.params = validatedData.params;
            return next();
        } catch (error) {
            return next(error);
        }
    };