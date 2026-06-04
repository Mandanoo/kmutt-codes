import { Router } from 'express';
import * as categoryController from '../controllers/category.controller.js';

const categoryRouter = Router();

categoryRouter.get('/', categoryController.getAll);

export default categoryRouter;