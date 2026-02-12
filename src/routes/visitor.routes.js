import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { cancelVisitor, createVisitor, deleteVisitor, exitVisitor, exportVisitors, listVisitors } from "../controllers/visitor.controller.js";

const router = express.Router();

router.use(authMiddleware); // protect all visitor routes

router.post("/",createVisitor);
router.get("/", listVisitors);
router.put("/:id/exit", exitVisitor);
router.put("/:id/cancel", cancelVisitor)
router.delete("/:id", deleteVisitor)
router.get("/export", exportVisitors)


export default router;
