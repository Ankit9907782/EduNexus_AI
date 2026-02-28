import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";

import toast from "react-hot-toast";

export default function HomeWork() {
  const { studentId } = useParams();
    const location = useLocation();
  
 const candidateName = location.state?.candidateName || "User";
 
  const [description, setDescription] = useState("");
  const [submissionDate, setSubmissionDate] = useState("");
  const [homeworkList, setHomeworkList] = useState([]);
  const [marks, setMarks] = useState({});
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);

  // 🔄 Fetch homework
  const fetchHomework = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/teacher/homework/${studentId}`
      );
      setHomeworkList(res.data);
    } catch (err) {
      toast.error("Failed to load homework 😓");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomework();
  }, [studentId]);

  // 📝 Assign homework
  const assignHomework = async () => {
    if (!description || !submissionDate) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setAssigning(true);

      await axios.post(
        "http://localhost:5000/api/teacher/homework/assign",
        {
          studentId,
          description,
          submissionDate,
        }
      );

      toast.success("Homework assigned successfully 🎉");

      setDescription("");
      setSubmissionDate("");
      fetchHomework();
    } catch (err) {
      toast.error("Error assigning homework ❌");
    } finally {
      setAssigning(false);
    }
  };

  // ✅ Mark homework
  const markHomework = async (homeworkId, status) => {
    try {
      await axios.post(
        "http://localhost:5000/api/teacher/homework/mark",
        {
          homeworkId,
          status,
          marks:
            status === "completed"
              ? 10
              : Number(marks[homeworkId] || 0),
        }
      );

      toast.success("Updated successfully 🎯");
      fetchHomework();
    } catch (err) {
      toast.error("Update failed ❌");
    }
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">

    {/* 🔝 NAVBAR */}
    <div className="sticky top-0 z-50 backdrop-blur-lg bg-white/60 border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-8 py-3">
        
        <h1 className="text-lg md:text-xl font-bold text-indigo-700">
          📚 Homework Panel
        </h1>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold">
            {candidateName?.charAt(0).toUpperCase()}
          </div>
          <span className="hidden sm:block font-medium text-gray-700">
            {candidateName}
          </span>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

      {/* 🎯 HEADER */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome, {candidateName} 👋
        </h2>
        <p className="text-gray-500">
          Manage assignments and track student performance
        </p>
      </div>

      {/* 📊 STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        
        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">Total Homework</p>
          <h3 className="text-2xl font-bold text-indigo-600">
            {homeworkList.length}
          </h3>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">Completed</p>
          <h3 className="text-2xl font-bold text-green-600">
            {homeworkList.filter(h => h.status === "completed").length}
          </h3>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow">
          <p className="text-gray-500 text-sm">Pending</p>
          <h3 className="text-2xl font-bold text-yellow-600">
            {homeworkList.filter(h => h.status === "pending").length}
          </h3>
        </div>

      </div>

      {/* ➕ ASSIGN SECTION */}
      <div className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-xl mb-10">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          ➕ Assign New Homework
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          
          <textarea
            placeholder="Write homework description..."
            className="border border-gray-200 focus:ring-2 focus:ring-indigo-400 outline-none p-3 rounded-lg resize-none md:col-span-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            className="border border-gray-200 focus:ring-2 focus:ring-indigo-400 outline-none p-3 rounded-lg"
            value={submissionDate}
            onChange={(e) => setSubmissionDate(e.target.value)}
          />

          <button
            onClick={assignHomework}
            disabled={assigning}
            className={`rounded-lg text-white font-medium transition ${
              assigning
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-105"
            }`}
          >
            {assigning ? "Assigning..." : "🚀 Assign"}
          </button>
        </div>
      </div>

      {/* 📋 HOMEWORK GRID */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : homeworkList.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow">
          <p className="text-gray-500 text-lg">
            No homework assigned yet 📭
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {homeworkList.map((hw) => (
            <div
              key={hw._id}
              className="group bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow-lg hover:shadow-2xl transition hover:-translate-y-1"
            >
              
              {/* Top */}
              <div className="flex justify-between items-start mb-3">
                <span
                  className={`px-3 py-1 text-xs rounded-full font-semibold ${
                    hw.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : hw.status === "incomplete"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {hw.status}
                </span>

                <span className="text-xs text-gray-400">
                  📅 {new Date(hw.submissionDate).toLocaleDateString()}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-800 font-medium mb-4 line-clamp-3">
                {hw.description}
              </p>

              {/* Actions */}
              {hw.status === "pending" ? (
                <div className="space-y-2">
                  
                  <input
                    type="number"
                    min="0"
                    max="10"
                    placeholder="Enter marks"
                    className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-indigo-400"
                    onChange={(e) =>
                      setMarks({
                        ...marks,
                        [hw._id]: e.target.value,
                      })
                    }
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => markHomework(hw._id, "completed")}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm"
                    >
                      ✅ Complete
                    </button>

                    <button
                      onClick={() => markHomework(hw._id, "incomplete")}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm"
                    >
                      ❌ Incomplete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 text-sm text-gray-600">
                  🎯 Marks: <span className="font-semibold">{hw.marks ?? "—"}</span>
                </div>
              )}
            </div>
          ))}

        </div>
      )}
    </div>
  </div>
)};
