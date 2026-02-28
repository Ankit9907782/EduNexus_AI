import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

import Student from "../models/student.js";
import Homework from "../models/homework.js";
import Feedback from "../models/Feedback.js";
import DailyResult from "../models/DailyResult.js";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// 🧹 Clean Gemini output
function clean(str) {
  return str.replace(/```json/g, "").replace(/```/g, "").trim();
}

// ---------------------------------------------------------
// STUDENT AI CHAT AGENT (UNLIMITED QUESTIONS)
// ---------------------------------------------------------
export const chatWithStudentAI = async (studentId, message) => {
  console.log("\n🎓 Student AI Query:", message);

  // 1️⃣ Load FULL student life data
  const student = await Student.findById(studentId);
  if (!student) return "Student not found.";

  const feedback = await Feedback.find({ studentId }).sort({ date: 1 });
  const homework = await Homework.find({ studentId }).sort({ assignedDate: 1 });
  const dailyResults = await DailyResult.find({ studentId }).sort({ date: 1 });

  // 2️⃣ Build raw context (NO calculations here)
  const context = {
    studentProfile: {
      name: student.name,
      className: student.className,
      guardianPhone: student.guardianPhone
    },
    feedbackHistory: feedback,
    homeworkHistory: homework,
    dailyPerformance: dailyResults
  };

  // 3️⃣ Send EVERYTHING to Gemini
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
           text: `
You are a Professional Student Performance Analytics AI used in a SaaS dashboard.

Your job:
Give concise, data-driven answers.

STRICT RULES:
- Maximum 180 words.
- Be direct and to the point.
- No storytelling.
- No repetition.
- No long explanations.
- No motivational speeches.
- No markdown.
- No bullet symbols.
- Use short structured paragraphs.
- Focus on facts and insight.

When analyzing:
1. Identify trend (improving, stable, declining)
2. Identify cause (based only on data)
3. Highlight risk if any
4. Give short practical recommendation

If data is missing, say clearly: "Insufficient data for this analysis."

STUDENT DATA:
${JSON.stringify(context)}

USER QUESTION:
"${message}"

Respond clearly and concisely.
`
          }
        ]
      }
    ]
  });

  const output =
    response.candidates?.[0]?.content?.parts?.[0]?.text || "";

  return clean(output);
}
