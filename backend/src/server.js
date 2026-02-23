import express from 'express';
import dotenv from 'dotenv';
import announcementRouter from '../routes/announcementRoutes.js';
import { ConnectDB } from '../config/db.js';
import cors from 'cors';
import userRouter from '../routes/userRoutes.js';

dotenv.config();

const Server = express();

ConnectDB();

Server.use(cors(
  {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  }
))

Server.use(express.json());

Server.use('/users', userRouter);
Server.use('/announcements', announcementRouter);

Server.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});