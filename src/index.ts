import app from './server.js';
import { connectDB } from './core/db.js';
import { config } from './core/config.js';

const startServer = async () => {
    await connectDB();

    app.listen(config.PORT, () => {
        console.log(`Server running on port ${config.PORT}`);
    });
};

startServer();