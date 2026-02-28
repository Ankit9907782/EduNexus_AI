import Student from "../models/student.js";
import User from "../models/user.js";
import { generateInitialFees } from "../utils/generateInitialFees.js";

export const registerStudent = async (req, res) => {
  try {
    const { studentName, className, guardianPhone, teacherCode } = req.body;

    const teacher = await User.findOne({ teacherCode });

    if (!teacher) {
      return res.status(404).json({
        message: "Invalid teacher code"
      });
    }

    const student = await Student.create({
      name: studentName,
      guardianPhone,
      className,
      teacherId: teacher._id
    });

      await generateInitialFees(student);

    res.json({
      message: "Student registered",
      student
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getStudentsByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;

    const students = await Student.find({ teacherId });

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
