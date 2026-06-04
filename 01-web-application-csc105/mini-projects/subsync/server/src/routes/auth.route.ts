import { Router } from 'express';
import {signup, login, logout, deleteAccount, me, updateUser} from '../controllers/auth.controller.js';
import { authenticate } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.post('/signup', signup);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.delete('/me', authenticate, deleteAccount);
authRouter.get('/me', authenticate, me);
authRouter.patch('/me', authenticate, updateUser);

export default authRouter;