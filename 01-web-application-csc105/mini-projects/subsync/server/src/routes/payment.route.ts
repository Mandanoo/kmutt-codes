import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { receiptUpload } from "../middlewares/upload.middleware.js";
import * as paymentController from "../controllers/payment.controller.js";

const paymentRouter = Router();

paymentRouter.use(authenticate);

paymentRouter.post("/", receiptUpload.single("receipt"), paymentController.create);
paymentRouter.get("/", paymentController.list);
paymentRouter.patch("/:id/approve", paymentController.approve);
paymentRouter.delete("/:id", paymentController.remove);
paymentRouter.get("/:id/receipt", paymentController.receipt);

export default paymentRouter;
