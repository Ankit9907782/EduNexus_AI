import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function TeacherDashboard() {
  const [data, setData] = useState({});
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const teacherId = localStorage.getItem("teacherId");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/auth/dashboard/${teacherId}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.teacherCode || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white/70 backdrop-blur-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-indigo-700 mb-10">
          🎓 Dashboard
        </h2>

        <nav className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/teacher/dashboard")}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-200 transition"
          >
            🏠 Home
          </button>

          <button
            onClick={() => navigate("/teacher/students")}
            className="text-left px-4 py-2 rounded-lg hover:bg-indigo-200 transition"
          >
            👨‍🎓 Students
          </button>

          <button className="text-left px-4 py-2 rounded-lg hover:bg-indigo-200 transition">
            ⚙️ Settings
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            Welcome back 👋
          </h1>

          {/* Avatar */}
          <div className="flex items-center gap-3 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full shadow">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-lg shadow-md">
              {data.teacherName
                ? data.teacherName.charAt(0).toUpperCase()
                : "T"}
            </div>

            <span className="font-medium text-gray-700">
              {data.teacherName || "Teacher"}
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Students Card */}
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-gray-600 text-lg">Total Students</h3>
            <p className="text-4xl font-bold text-indigo-700 mt-2">
              {data.totalStudents || 0}
            </p>
          </div>

          {/* Activity Card */}
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-gray-600 text-lg">Activity</h3>
            <p className="text-2xl font-semibold text-green-600 mt-2">
              Active ✅
            </p>
          </div>

          {/* Quick Action */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between">
            <h3 className="text-lg font-semibold">Manage Students</h3>
            <button
              onClick={() => navigate("/teacher/students")}
              className="mt-4 bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              View Students →
            </button>
          </div>

        </div>

        {/* Teacher Info Section */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Subject Card */}
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">
              📚 Subject
            </h2>

            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              {data.teacherSubjects || "Not Assigned"}
            </span>
          </div>

          {/* Teacher Code Card */}
          <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-2">
              🔑 Teacher Code
            </h2>

            <p className="text-gray-500 text-sm mb-4">
              Share this code with students to join
            </p>

            <div className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg">
              <span className="font-mono text-lg text-indigo-700 tracking-wider">
                {data.teacherCode || "N/A"}
              </span>

              <button
                onClick={handleCopy}
                className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg text-sm transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
