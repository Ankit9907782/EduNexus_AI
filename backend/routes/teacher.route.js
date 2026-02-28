import express from "express";
import {
  getHomeworkByStudent,
  getWeeklyFeedbackStatus,
  addWeeklyFeedback,
  assignHomework,
  markHomework
} from "../controllers/teacher.controller.js";

const router = express.Router();

// Weekly feedback
router.post("/feedback", addWeeklyFeedback);
router.post("/feedback", addWeeklyFeedback);
router.get("/feedback/status/:studentId", getWeeklyFeedbackStatus);


// Assign homework
router.post("/homework/assign", assignHomework);

router.get("/homework/:studentId", getHomeworkByStudent);
// Mark homework
router.post("/homework/mark", markHomework);

export default router;
