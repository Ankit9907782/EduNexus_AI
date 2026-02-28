// import Feedback from "../models/Feedback.js";
// import Homework from "../models/homework.js";

// export const calculateDailyPercentage = async (studentId, date = new Date()) => {
//   // 📅 Today end (used for guardian + homework)
//   const start = new Date(date);
//   start.setHours(0, 0, 0, 0);

//   const end = new Date(date);
//   end.setHours(23, 59, 59, 999);

//   /* =======================
//      1️⃣ GUARDIAN (AVERAGE TILL TODAY)
//      ======================= */

//   const guardianFeedback = await Feedback.find({
//     studentId,
//     givenBy: "guardian",
//     date: { $lte: end } // 👈 ALL DAYS till today
//   });

//   const guardianScore = guardianFeedback.length
//     ? guardianFeedback.reduce((sum, f) => sum + f.score, 0) /
//       guardianFeedback.length
//     : 0;

//   /* =======================
//      2️⃣ TEACHER (LATEST WEEKLY)
//      ======================= */

//   const teacherFeedback = await Feedback.findOne({
//     studentId,
//     givenBy: "teacher"
//   }).sort({ date: -1 });

//   const teacherScore = teacherFeedback ? teacherFeedback.score : 0;

//   /* =======================
//      3️⃣ HOMEWORK (TODAY ONLY)
//      ======================= */

//   const homeworkToday = await Homework.find({
//     studentId,
//     assignedDate: { $gte: start, $lte: end }
//   });

//   let homeworkScore = 0;
//   if (homeworkToday.length > 0) {
//     const completed = homeworkToday.filter(
//       h => h.status === "completed"
//     ).length;

//     homeworkScore = (completed / homeworkToday.length) * 10;
//   }

//   /* =======================
//      4️⃣ FINAL PERCENTAGE
//      ======================= */

//   const total = guardianScore + teacherScore + homeworkScore;
//   const percentage = (total / 30) * 100;

//   return {
//     guardianScore: Number(guardianScore.toFixed(2)),
//     teacherScore: Number(teacherScore.toFixed(2)),
//     homeworkScore: Number(homeworkScore.toFixed(2)),
//     percentage: Number(percentage.toFixed(2))
//   };
// };

import Feedback from "../models/Feedback.js";
import Homework from "../models/homework.js";

export const calculateDailyPercentage = async (studentId, date = new Date()) => {

  /* =======================
     1️⃣ GUARDIAN (AVERAGE)
     ======================= */

  const guardianFeedback = await Feedback.find({
    studentId,
    givenBy: "guardian"
  });

  const guardianScore = guardianFeedback.length
    ? guardianFeedback.reduce((s, f) => s + f.score, 0) /
      guardianFeedback.length
    : 0;

  /* =======================
     2️⃣ TEACHER (LATEST)
     ======================= */

  // const teacherFeedback = await Feedback.findOne({
  //   studentId,
  //   givenBy: "teacher"
  // }).sort({ date: -1 });

  // const teacherScore = teacherFeedback ? teacherFeedback.score : 0;

   /* =======================
     2️⃣ TEACHER (AVERAGE)  ✅ UPDATED
     ======================= */

  const teacherFeedback = await Feedback.find({
    studentId,
    givenBy: "teacher"
  });

  const teacherScore = teacherFeedback.length
    ? teacherFeedback.reduce((s, f) => s + f.score, 0) /
      teacherFeedback.length
    : 0;
    
  /* =======================
     3️⃣ HOMEWORK (CONDITIONAL)
     ======================= */

  const homework = await Homework.find({
    studentId,
    submissionDate: { $lte: date }   // 👈 only AFTER submission date
  });

  let homeworkScore = 0;
  let totalMarks = 20; // default (guardian + teacher)

  if (homework.length > 0) {
    const validHomework = homework.filter(
      h => h.status !== "pending"
    );

    if (validHomework.length > 0) {
      homeworkScore =
        validHomework.reduce((s, h) => s + h.marks, 0) /
        validHomework.length;

      totalMarks = 30; // 👈 homework included
    }
  }

  /* =======================
     4️⃣ FINAL PERCENTAGE
     ======================= */

  const totalScore = guardianScore + teacherScore + homeworkScore;
  const percentage = (totalScore / totalMarks) * 100;

  return {
    guardianScore: Number(guardianScore.toFixed(2)),
    teacherScore: Number(teacherScore.toFixed(2)),
    homeworkScore: Number(homeworkScore.toFixed(2)),
    percentage: Number(percentage.toFixed(2)),
    totalMarks
  };
};
