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
            
            // req.query and req.params are getters in Express, so we mutate the existing object instead of reassigning
            if (validatedData.query) {
                Object.keys(req.query).forEach(key => delete req.query[key]);
                Object.assign(req.query, validatedData.query);
            }
            if (validatedData.params) {
                Object.keys(req.params).forEach(key => delete req.params[key]);
                Object.assign(req.params, validatedData.params);
            }
            
            return next();
        } catch (error) {
            return next(error);
        }
    };