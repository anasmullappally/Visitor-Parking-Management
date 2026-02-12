import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createVisitor } from "../controllers/visitor.controller.js";

const router = express.Router();

router.use(authMiddleware); // protect all visitor routes

router.post("/",createVisitor);

export default router;
