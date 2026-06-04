import { Router } from "express";
import { getAdminStats } from "../controllers/adminController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";

const router = Router();

router.get("/stats", authenticate, authorize("Admin"), getAdminStats);

export default router;
