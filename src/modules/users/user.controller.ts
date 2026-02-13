import { Router } from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  followUser
} from './user.service.js';

import { authMiddleware } from '../../middleware/auth.middleware.js';

const userRouter = Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/profile', authMiddleware, getUserProfile);
userRouter.post('/follow/:userId', authMiddleware, followUser);

export default userRouter;
