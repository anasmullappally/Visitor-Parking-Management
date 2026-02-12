import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createVisitor, exitVisitor, listVisitors } from "../controllers/visitor.controller.js";

const router = express.Router();

router.use(authMiddleware); // protect all visitor routes

router.post("/",createVisitor);
router.get("/", listVisitors);
router.put("/:id/exit", exitVisitor);

export default router;
