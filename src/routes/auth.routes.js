import express from "express";
import { login, signup } from "../controllers/auth.controller.js";
import { loginRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", loginRateLimiter, login);

export default router;
