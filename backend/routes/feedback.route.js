import express from "express";
import {
  addDailyFeedback,
  getDailyFeedback
} from "../controllers/feedback.controller.js";

const router = express.Router();

router.post("/daily", addDailyFeedback);
router.get("/:studentId", getDailyFeedback);

export default router;
