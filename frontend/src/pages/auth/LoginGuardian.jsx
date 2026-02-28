import { useState } from "react";
import { guardianLogin } from "../../services/authService";

export default function LoginGuardian() {
  const [phone, setPhone] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await guardianLogin({ phone });

      // ✅ store full student object
      localStorage.setItem("student", JSON.stringify(res.data.student));
      localStorage.setItem("studentId", res.data.student._id);

      window.location.href = "/guardian/dashboard";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form className="bg-white p-6 w-80 shadow rounded" onSubmit={submit}>
        <h2 className="text-xl mb-4 font-bold text-center">
          Guardian Login
        </h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Guardian Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="bg-green-600 hover:bg-green-700 text-white w-full p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}
