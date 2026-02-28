import express from "express";
import { registerTeacher, loginTeacher, getTeacherDashboard, getTeacherStudents } from "../controllers/auth.controller.js";
import { guardianLogin } from "../controllers/auth.controller.js";



const router = express.Router();

router.post("/register", registerTeacher);
router.post("/login", loginTeacher);
router.post("/guardian-login", guardianLogin);
router.get("/dashboard/:teacherId", getTeacherDashboard);
router.get("/students/:teacherId", getTeacherStudents);
export default router;
