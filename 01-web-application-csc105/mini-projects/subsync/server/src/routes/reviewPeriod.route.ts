import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import * as reviewPeriodController from '../controllers/reviewPeriod.controller.js';

const reviewPeriodRouter = Router();

reviewPeriodRouter.use(authenticate);

reviewPeriodRouter.post('/', reviewPeriodController.create);
reviewPeriodRouter.get('/', reviewPeriodController.getAll);
reviewPeriodRouter.get('/:id', reviewPeriodController.getOne);
reviewPeriodRouter.patch('/:id', reviewPeriodController.update);
reviewPeriodRouter.delete('/:id', reviewPeriodController.remove);

export default reviewPeriodRouter;
