import { z } from 'zod';
import 'dotenv/config';

// Essential env validation
const envSchema = z.object({
    PORT: z.string().default('5000'),
    MONGO_URI: z.string(),
    JWT_SECRET: z.string(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error('Invalid environment variables:', parsedEnv.error.format());
    process.exit(1);
}

export const config = parsedEnv.data;