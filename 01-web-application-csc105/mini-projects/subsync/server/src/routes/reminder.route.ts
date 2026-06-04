import { Router } from 'express';
import { authenticate } from "../middlewares/auth.middleware.js";
import * as reminderController from '../controllers/reminder.controller.js';

const reminderRouter = Router();

reminderRouter.use(authenticate);

reminderRouter.get('/', reminderController.getAll);
reminderRouter.patch('/:id/read', reminderController.markAsRead);

export default reminderRouter;