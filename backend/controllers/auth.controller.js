import User from "../models/user.js";
import bcrypt from "bcrypt";
import Student from "../models/Student.js";
import { generateTeacherCode } from "../utils/generatedTeacherCode.js";

// import User from "../models/user.js";
// import Student from "../models/student.js";

export const getTeacherDashboard = async (req, res) => {
  try {
    const { teacherId } = req.params;

    const teacher = await User.findById(teacherId).select("name subjects teacherCode");
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    const totalStudents = await Student.countDocuments({ teacherId });

    res.json({
      teacherName: teacher.name,
      teacherSubjects: teacher.subjects,
      teacherCode: teacher.teacherCode,
      totalStudents
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTeacherStudents = async (req, res) => {
  try {
    const { teacherId } = req.params;

    const students = await Student.find({ teacherId }).select(
      "name className guardianPhone"
    );

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const guardianLogin = async (req, res) => {
  try {
    const { phone } = req.body;

    const student = await Student.findOne({ guardianPhone: phone });

    if (!student) {
      return res.status(404).json({
        message: "No student linked with this number"
      });
    }

    res.json({
      message: "Guardian login successful",
      student
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const registerTeacher = async (req, res) => {
  try {
    const { name, phone, password, subjects } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacherCode = generateTeacherCode();

    const teacher = await User.create({
      name,
      phone,
      password: hashedPassword,
      teacherCode,
      subjects
    });

    res.json({
      message: "Teacher registered",
      teacherCode
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const loginTeacher = async (req, res) => {
  try {
    const { phone, password } = req.body;

    const teacher = await User.findOne({ phone });
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Wrong password" });
    }

    res.json({
      message: "Login successful",
      teacherId: teacher._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
