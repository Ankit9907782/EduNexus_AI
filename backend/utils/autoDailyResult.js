// import cron from "node-cron";
// import Student from "../models/student.js";
// import DailyResult from "../models/dailyResult.js";
// import { calculateDailyPercentage } from "./calculateScore.js";

// cron.schedule("59 23 * * *", async () => {
//   try {
//     const students = await Student.find();

//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);

//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     for (const student of students) {
//       // Prevent duplicate daily result
//       const alreadyExists = await DailyResult.findOne({
//         studentId: student._id,
//         date: { $gte: startOfDay, $lte: endOfDay }
//       });

//       if (alreadyExists) continue;

//       const scores = await calculateDailyPercentage(student._id);

//       await DailyResult.create({
//   studentId: student._id,
//   guardianMarks: scores.guardianMarks,
//   teacherMarks: scores.teacherMarks,
//   homeworkMarks: scores.homeworkMarks,
//   percentage: scores.percentage,
//   date: new Date()
// });


//     }

//     console.log("✅ Daily result calculated for all students");
//   } catch (error) {
//     console.error("❌ Daily calculation error:", error.message);
//   }
// });


import cron from "node-cron";
import Student from "../models/student.js";
import DailyResult from "../models/dailyResult.js";
import { calculateDailyPercentage } from "./calculateScore.js";

cron.schedule("59 23 * * *", async () => {
  try {
    const students = await Student.find();

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    for (const student of students) {
      // Prevent duplicate daily result
      const alreadyExists = await DailyResult.findOne({
        studentId: student._id,
        date: { $gte: startOfDay, $lte: endOfDay }
      });

      if (alreadyExists) continue;

      const scores = await calculateDailyPercentage(student._id);

     await DailyResult.create({
           studentId: student._id,
           guardianScore: scores.guardianScore,
           teacherScore: scores.teacherScore,
           homeworkScore: scores.homeworkScore,
           percentage: scores.percentage
         });


    }

    console.log("✅ Daily result calculated for all students");
  } catch (error) {
    console.error("❌ Daily calculation error:", error.message);
  }
});
