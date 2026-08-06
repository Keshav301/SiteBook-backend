import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { sendSuccess, sendError } from './core/utils/response.js';
import authRoutes from './modules/auth/auth.routes.js';
import visitorRoutes from './modules/visitors/visitor.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/visitors', visitorRoutes);

app.get('/api/v1/health', (req: Request, res: Response) => {
    sendSuccess(res, 200, { status: 'ok' }, 'Health check passed');
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);

    if (err.name === 'ZodError') {
        return sendError(res, 400, 'Validation Error', err.errors);
    }

    sendError(res, err.status || 500, err.message || 'Internal Server Error');
});

export default app;