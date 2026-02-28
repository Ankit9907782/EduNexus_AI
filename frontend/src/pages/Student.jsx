import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Student() {
  const [students, setStudents] = useState([]);
  const [score, setScore] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [submittedDate, setSubmittedDate] = useState({});
  const [feeAmount, setFeeAmount] = useState({});
  const navigate = useNavigate();

  const teacherId = localStorage.getItem("teacherId");

  // Fetch students
  useEffect(() => {
    if (!teacherId) return;

    axios
      .get(`http://localhost:5000/api/auth/students/${teacherId}`)
      .then(async (res) => {
        const studentsData = res.data;
        setStudents(studentsData);

        const statusPromises = studentsData.map(async (s) => {
          try {
            const statusRes = await axios.get(
              `http://localhost:5000/api/teacher/feedback/status/${s._id}`
            );
            return { studentId: s._id, ...statusRes.data };
          } catch {
            return { studentId: s._id, submitted: false };
          }
        });

        const statuses = await Promise.all(statusPromises);
        const submittedMap = {};
        const submittedDateMap = {};

        statuses.forEach((st) => {
          submittedMap[st.studentId] = st.submitted;
          if (st.submitted) submittedDateMap[st.studentId] = st.date;
        });

        setSubmitted(submittedMap);
        setSubmittedDate(submittedDateMap);
      })
      .catch(() => toast.error("Failed to load students"));
  }, [teacherId]);

  const submitFeedback = async (studentId) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/teacher/feedback",
        {
          studentId,
          score: score[studentId],
        }
      );

      toast.success("Feedback submitted ✅");

      setSubmitted({ ...submitted, [studentId]: true });
      setSubmittedDate({
        ...submittedDate,
        [studentId]: res.data.feedback.date,
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const updateFees = async (studentId) => {
    try {
      if (!feeAmount[studentId]) {
        toast.warning("Enter fee amount");
        return;
      }

      await axios.post(
        `http://localhost:5000/api/fees/create/${studentId}`,
        { amount: feeAmount[studentId] }
      );

      toast.success("Fees updated 💰");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating fees");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <ToastContainer />

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        👨‍🏫 My Students Dashboard
      </h2>

      {/* Responsive Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((s) => (
          <div
            key={s._id}
            className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg p-5 hover:scale-[1.02] transition"
          >
            {/* Avatar + Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg">
                {s.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {s.name}
                </h3>
                <p className="text-sm text-gray-500">{s.className}</p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-3">
              📞 {s.guardianPhone}
            </p>

            {/* Feedback Section */}
            <div className="flex gap-2 mb-3">
              <input
                type="number"
                placeholder="Score"
                value={score[s._id] || ""}
                disabled={submitted[s._id]}
                onChange={(e) =>
                  setScore({ ...score, [s._id]: e.target.value })
                }
                className="border px-2 py-1 rounded w-full"
              />

              <button
                onClick={() => submitFeedback(s._id)}
                disabled={submitted[s._id]}
                className={`px-3 py-1 rounded text-white text-sm ${
                  submitted[s._id]
                    ? "bg-gray-400"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {submitted[s._id] ? "Done" : "Submit"}
              </button>
            </div>

            {submitted[s._id] && submittedDate[s._id] && (
              <p className="text-green-600 text-xs mb-3">
                ✔ Submitted:{" "}
                {new Date(submittedDate[s._id]).toLocaleDateString()}
              </p>
            )}

            {/* Buttons Grid */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              <button
                onClick={() => navigate(`/daily-results/${s._id}`)}
                className="bg-green-500 hover:bg-green-600 text-white py-1 rounded text-sm"
              >
                Results
              </button>

              <button
                onClick={() =>
                  navigate(`/homework/${s._id}`, {
                    state: { candidateName: s.name },
                  })
                }
                className="bg-yellow-500 hover:bg-yellow-600 text-white py-1 rounded text-sm"
              >
                Homework
              </button>

              <button
                onClick={() => navigate(`/fees-Confirmation/${s._id}`)}
                className="bg-pink-500 hover:bg-pink-600 text-white py-1 rounded text-sm"
              >
                Fees Page
              </button>

              <button
                onClick={() => navigate(`/chat/teacher/${s._id}`)}
                className="bg-indigo-500 hover:bg-indigo-600 text-white py-1 rounded text-sm"
              >
                Chat
              </button>
            </div>

            {/* Fee Input */}
            <div className="flex gap-2 mt-4">
              <input
                type="number"
                placeholder="Monthly Fee"
                value={feeAmount[s._id] || ""}
                onChange={(e) =>
                  setFeeAmount({ ...feeAmount, [s._id]: e.target.value })
                }
                className="border px-2 py-1 rounded w-full"
              />

              <button
                onClick={() => updateFees(s._id)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-3 rounded text-sm"
              >
                Save
              </button>
            </div>

            {/* AI Button */}
            <button
              onClick={() => navigate(`/ai-chat/${s._id}`)}
              className="w-full mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
            >
              🤖 Ask AI About Student
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
