import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { configDotenv } from 'dotenv';
import authRoutes from './routes/userRouter.js';
import habitRoutes from './routes/habitRouter.js';

configDotenv();

export const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173', // Your React port
  credentials: true // Crucial for allowing cookies to pass through CORS
}));

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/habit-tracker";
const PORT = process.env.PORT || 8000;


mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });


app.get('/', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);

app.use('/api/habits', habitRoutes);