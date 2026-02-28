// import DailyResult from "../models/dailyResult.js";
// import { calculateDailyPercentage } from "../utils/calculateScore.js";

// export const createDailyResult = async (req, res) => {
//   try {
//     const { studentId } = req.body;

//     // Prevent duplicate result for today
//     const todayStart = new Date();
//     todayStart.setHours(0, 0, 0, 0);

//     const todayEnd = new Date();
//     todayEnd.setHours(23, 59, 59, 999);

//     const existingResult = await DailyResult.findOne({
//       studentId,
//       date: { $gte: todayStart, $lte: todayEnd }
//     });

//     if (existingResult) {
//       return res.status(400).json({
//         message: "Daily result already calculated today"
//       });
//     }

//     // Calculate scores
//     const scores = await calculateDailyPercentage(studentId);

//     const result = await DailyResult.create({
//       studentId,
//       guardianScore: scores.guardianScore,
//       teacherScore: scores.teacherScore,
//       homeworkScore: scores.homeworkScore,
//       percentage: scores.percentage
//     });

//     res.json({
//       message: "Daily result calculated",
//       result
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// export const getDailyResults = async (req, res) => {
//   try {
//     const { studentId } = req.params;

//     const results = await DailyResult
//       .find({ studentId })
//       .sort({ date: -1 });

//     res.json(results);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };





import DailyResult from "../models/dailyResult.js";
import { calculateDailyPercentage } from "../utils/calculateScore.js";


// =============================
// CREATE DAILY RESULT
// =============================
export const createDailyResult = async (req, res) => {
  try {
    const { studentId } = req.body;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const existingResult = await DailyResult.findOne({
      studentId,
      date: { $gte: todayStart, $lte: todayEnd }
    });

    if (existingResult) {
      return res.status(400).json({
        message: "Daily result already calculated today"
      });
    }

    const scores = await calculateDailyPercentage(studentId);

    const result = await DailyResult.create({
      studentId,
      date: new Date(), // ✅ MUST ADD
      guardianScore: scores.guardianScore,
      teacherScore: scores.teacherScore,
      homeworkScore: scores.homeworkScore,
      percentage: scores.percentage
    });

    res.json({
      message: "Daily result calculated",
      result
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// =============================
// GET DAILY RESULTS (MONTH BASED)
// =============================
export const getDailyResults = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { month, year } = req.query;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const selectedMonth = Number(month);
    const selectedYear = Number(year);

    const startDate = new Date(selectedYear, selectedMonth, 1);
    const endDate = new Date(selectedYear, selectedMonth + 1, 0, 23, 59, 59);

    // 🔵 If previous month → show only last day
    if (
      selectedYear < currentYear ||
      (selectedYear === currentYear && selectedMonth < currentMonth)
    ) {
      const lastDay = new Date(selectedYear, selectedMonth + 1, 0);

      const result = await DailyResult.findOne({
        studentId,
        date: {
          $gte: new Date(lastDay.setHours(0, 0, 0, 0)),
          $lte: new Date(lastDay.setHours(23, 59, 59, 999))
        }
      });

      return res.json(result ? [result] : []);
    }

    // 🟢 Current month → show all days
    const results = await DailyResult.find({
      studentId,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });

    res.json(results);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
