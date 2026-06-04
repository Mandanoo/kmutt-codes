import { Router } from "express";
import { register, login, logout, getMe } from "../controllers/authController";
import { authenticate } from "../middlewares/authenticate";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", authenticate, logout);
router.get("/me", authenticate, getMe); // ← authenticate runs first

export default router;
