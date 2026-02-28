import { useState } from "react";
import { teacherLogin } from "../../services/authService";
import teacherImg from "../../assets/teacher-image.png";
import { useNavigate, Link } from "react-router-dom";
import { FiPhone, FiLock } from "react-icons/fi";

export default function TeacherLogin() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); // ✅ prevent page reload

    try {
      const res = await teacherLogin({ phone, password });

      // ✅ save teacherId after successful login
      localStorage.setItem("teacherId", res.data.teacherId);

      // ✅ redirect to dashboard
      navigate("/teacher/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-blue-100 px-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex w-full max-w-4xl">

        {/* LEFT: FORM */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-extrabold text-blue-900 text-center mb-6">
            Teacher Login
          </h2>

          <form onSubmit={submit} className="flex flex-col gap-4">

            {/* Phone */}
            <div className="relative">
              <FiPhone className="absolute top-3 left-3 text-gray-400" />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Phone"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FiLock className="absolute top-3 left-3 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Password"
                required
              />
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-800 transition"
            >
              Login
            </button>
          </form>

          <p className="py-4 text-gray-600 text-center">
            Don't have an account?{" "}
            <Link to="/register/teacher" className="text-blue-600 font-semibold">
              Register
            </Link>
          </p>
        </div>

        {/* RIGHT: IMAGE */}
        <div className="hidden md:flex w-1/2 bg-blue-600 items-center justify-center p-6">
          <img
            src={teacherImg}
            alt="Teacher Illustration"
            className="max-h-80 object-contain"
          />
        </div>

      </div>
    </div>
  );
}
