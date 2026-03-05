import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import logRoutes from './routes/logRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import { seedDatabase } from './utils/seeder.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reports', reportRoutes);

import { MongoMemoryServer } from 'mongodb-memory-server';

// Database Connection
const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) return; // Already connected

    try {
        let mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            console.log('No MONGODB_URI found. Starting MongoDB Memory Server...');
            const mongoServer = await MongoMemoryServer.create();
            mongoUri = mongoServer.getUri();
            console.log(`Memory Server running at: ${mongoUri}`);
        }

        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB');

        // Auto-seed if database is empty
        await seedDatabase();
    } catch (error) {
        console.error('Error connecting to Database:', error);
        // Don't exit in serverless environment
        if (!process.env.VERCEL) process.exit(1);
    }
};

// Initialize DB
connectDB();

// Only listen if NOT running as a serverless function on Vercel
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;
