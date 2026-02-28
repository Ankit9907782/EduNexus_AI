import { useState } from "react";
import { registerStudent } from "../../services/studentService";


export default function RegisterStudent() {
  const [studentName, setStudentName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [teacherCode, setTeacherCode] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await registerStudent({
        studentName,
        guardianPhone,
        teacherCode
      });
      alert("Student registered successfully");
      window.location.href = "/login/guardian";
    } catch (err) {
      alert(err.response?.data?.message || "Invalid teacher code");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form className="bg-white p-6 w-96 shadow" onSubmit={submit}>
        <h2 className="text-xl mb-4 font-bold">Student Registration</h2>

        <input className="border p-2 w-full mb-2"
          placeholder="Student Name"
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input className="border p-2 w-full mb-2"
          placeholder="Guardian Phone"
          onChange={(e) => setGuardianPhone(e.target.value)}
        />

        <input className="border p-2 w-full mb-3"
          placeholder="Teacher Code"
          onChange={(e) => setTeacherCode(e.target.value)}
        />

        <button className="bg-purple-600 text-white w-full p-2">
          Register Student
        </button>
      </form>
    </div>
  );
}
