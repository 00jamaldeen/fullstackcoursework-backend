import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import lessonsRoutes from './routes/lessons.js';
import ordersRouter from './routes/orders.js';
import enrolmentRouter from './routes/enrolment.js';
import teachersRouter from './routes/teachers.js';
import { connectDB } from './config/db.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/images', express.static('public/images'));

// Test route
app.get('/', (req, res) => {
    res.send('After School Activities API is running!');
});

app.use('/lessons', lessonsRoutes);

app.use('/orders', ordersRouter);

app.use('/enrolment', enrolmentRouter);

app.use('/teachers', teachersRouter);

// Start server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log('Server startup failed:', error);
    }
}

startServer();