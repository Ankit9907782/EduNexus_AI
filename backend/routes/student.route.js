import express from "express";
import {
  registerStudent,
  getStudentsByTeacher
} from "../controllers/student.controller.js";

const router = express.Router();

router.post("/register", registerStudent);
router.get("/teacher/:teacherId", getStudentsByTeacher);

export default router;
