import express from 'express';
import { CreateUser } from '../controller/announcementController/UserTestController.js';

const userRouter = express.Router();

userRouter.post('/createUser', CreateUser);

export default userRouter;