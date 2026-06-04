import { Router } from 'express';
import { authenticate } from "../middlewares/auth.middleware.js";
import * as subscriptionController from '../controllers/subscription.controller.js';
import * as participantController from '../controllers/participant.controller.js';

const subscriptionRouter = Router();

subscriptionRouter.use(authenticate);

subscriptionRouter.post('/', subscriptionController.create);
subscriptionRouter.get('/', subscriptionController.getAll);
subscriptionRouter.patch('/:id', subscriptionController.update);
subscriptionRouter.get('/:id', subscriptionController.getOne);
subscriptionRouter.delete('/:id', subscriptionController.remove);

subscriptionRouter.get('/:id/participants', participantController.getAll);
subscriptionRouter.post('/:id/participants', participantController.add);
subscriptionRouter.delete('/:id/participants/:participantId', participantController.remove);

export default subscriptionRouter;
