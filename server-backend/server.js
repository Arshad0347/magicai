
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware, requireAuth } from '@clerk/express';
import aiRouter from './routes/aiRoutes.js';
import connectCloudinary from './configs/cloudinary.js';
import userRoutes from './routes/userRoutes.js';


const app = express();
await connectCloudinary()

// Middleware
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

// Public route
app.get('/', (req, res) => res.send('Server is Live!'));


const PORT =  5500; // Use environment variable

app.use('/api/ai', requireAuth(), aiRouter);
app.use('/api/user', requireAuth(), userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`); // Template literal
});

