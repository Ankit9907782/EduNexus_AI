import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";

export default function GuardianDashboard() {
  const [student, setStudent] = useState(null);
  const [score, setScore] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedDate, setSubmittedDate] = useState(null);

  const navigate = useNavigate();

  // Load student
  useEffect(() => {
    const storedStudent = localStorage.getItem("student");
    if (storedStudent) {
      setStudent(JSON.parse(storedStudent));
    }
  }, []);

  // Check today's feedback
  useEffect(() => {
    if (!student) return;

    axios
      .get(`http://localhost:5000/api/feedback/${student._id}`)
      .then((res) => {
        if (res.data.submitted) {
          setSubmitted(true);
          setSubmittedDate(res.data.date);
        }
      })
      .catch(() => {});
  }, [student]);

  const submitDailyFeedback = async () => {
    if (!score) {
      return toast.error("Please enter a score between 0-10");
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/feedback/daily",
        {
          studentId: student._id,
          score,
        }
      );

      setSubmitted(true);
      setSubmittedDate(res.data.feedback.date);

      toast.success("Daily feedback submitted successfully 🎉");
    } catch (err) {
      toast.error(err.response?.data?.message || "Already submitted today");
    }
  };

  if (!student) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

      <Toaster position="top-right" />

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white/70 backdrop-blur-xl shadow-xl p-6 border-r border-white/40">

        <h2 className="text-2xl font-bold text-indigo-700 mb-10">
          👨‍👩‍👧 Parent Portal
        </h2>

        {/* Student Profile */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-800">{student.name}</p>
            <p className="text-sm text-gray-500">Class {student.className}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-3 text-sm">
          <button
            onClick={() => navigate(`/daily-results/${student._id}`)}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-100 transition"
          >
            📊 Academic Results
          </button>

          <button
            onClick={() => navigate(`/fees/${student._id}`)}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-100 transition"
          >
            💳 Tuition Fees
          </button>

          <button
            onClick={() => navigate(`/chat/guardian/${student._id}`)}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-100 transition"
          >
            💬 Message Teacher
          </button>

          <button
            // onClick={() =>
            //   navigate("/ai-interview", {
            //     state: {
            //       candidateName: student.name,
            //       studentId: student._id,
            //     },
            //   })
            // }
            onClick={() => navigate(`/ai-chat/${student._id}`)}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-100 transition"
          >
            🎤 AI Analyzing
          </button>
        </nav>

      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto ">

        {/* Header */}
        <div className="flex justify-between items-center mb-10 ">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Welcome back 👋
          </h1>

          <div className="bg-white/70 backdrop-blur-md px-5 py-2 rounded-full shadow flex items-center gap-3">
            <span className="text-gray-600 text-sm">
              Guardian: {student.guardianPhone}
            </span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-gray-500">Student Name</h3>
            <p className="text-2xl font-bold text-indigo-700 mt-2">
              {student.name}
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-gray-500">Class</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">
              {student.className}
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-gray-500">Feedback Status</h3>
            <p className="text-xl font-semibold mt-2">
              {submitted ? (
                <span className="text-green-600">Submitted ✅</span>
              ) : (
                <span className="text-red-500">Pending ❌</span>
              )}
            </p>
          </div>

        </div>

        {/* Daily Feedback Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg p-8">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            📅 Daily Performance Feedback
          </h2>

          <div className="flex flex-col md:flex-row gap-4 items-center">

            <input
              type="number"
              placeholder="Enter score (0-10)"
              value={score}
              disabled={submitted}
              onChange={(e) => setScore(e.target.value)}
              className="border border-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none px-4 py-3 rounded-xl w-full md:w-60 transition"
            />

            <button
              onClick={submitDailyFeedback}
              disabled={submitted}
              className={`px-6 py-3 rounded-xl font-medium text-white transition-all duration-300 shadow-md ${
                submitted
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105"
              }`}
            >
              {submitted ? "Feedback Submitted" : "Submit Feedback"}
            </button>
          </div>

          {submitted && submittedDate && (
            <p className="text-green-600 text-sm mt-4">
              ✔ Submitted on{" "}
              {new Date(submittedDate).toLocaleDateString()}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}