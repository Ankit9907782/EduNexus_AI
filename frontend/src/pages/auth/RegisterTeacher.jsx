// import { useState } from "react";
// import { teacherRegister } from "../../services/authService";

// export default function RegisterTeacher()  {
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [subjects, setSubjects] = useState("");
//   const [teacherCode, setTeacherCode] = useState(null);

//   const submit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await teacherRegister({ name, phone, password, subjects });
//       setTeacherCode(res.data.teacherCode);
//     } catch (err) {
//       alert(err.response?.data?.error || "Error");
//     }
//   };

//   return (
//     <div className="h-screen flex justify-center items-center bg-gray-100">
//       <form className="bg-white p-6 w-96 shadow" onSubmit={submit}>
//         <h2 className="text-xl mb-4 font-bold">Teacher Register</h2>

//         <input className="border p-2 w-full mb-2"
//           placeholder="Name"
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input className="border p-2 w-full mb-2"
//           placeholder="Phone"
//           onChange={(e) => setPhone(e.target.value)}
//         />

//          <input className="border p-2 w-full mb-2"
//           placeholder="Name"
//           onChange={(e) => setSubjects(e.target.value)}
//         />

//         <input className="border p-2 w-full mb-3"
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button className="bg-blue-600 text-white w-full p-2">
//           Register
//         </button>

//         {teacherCode && (
//           <div className="mt-4 p-3 bg-green-100 text-green-800 text-center">
//             <p className="font-semibold">Your Teacher Code</p>
//             <p className="text-lg">{teacherCode}</p>
//             <p className="text-sm">Share this with guardians</p>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// }




import { useState } from "react";
import { teacherRegister } from "../../services/authService";
import teacherImg from "../../assets/teacher-image.png"; 
// change filename accordingly

import { FiUser, FiPhone, FiLock, FiBook, FiCopy } from "react-icons/fi";

export default function RegisterTeacher() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [subjects, setSubjects] = useState("");
  const [teacherCode, setTeacherCode] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await teacherRegister({ name, phone, password, subjects });
      setTeacherCode(res.data.teacherCode);
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };
return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-blue-100 px-4">
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex w-full max-w-4xl">

      {/* LEFT: FORM */}
      <div className="w-full md:w-1/2 p-8">
        <h2 className="text-2xl font-extrabold text-blue-900 text-center mb-6">
          Teacher Register
        </h2>

        <form onSubmit={submit} className="flex flex-col gap-4">

          {/* Name */}
          <div className="relative">
            <FiUser className="absolute top-3 left-3 text-gray-400" />
            <input
              className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Full Name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <FiPhone className="absolute top-3 left-3 text-gray-400" />
            <input
              className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Phone"
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {/* Subjects */}
          <div className="relative">
            <FiBook className="absolute top-3 left-3 text-gray-400" />
            <input
              className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Subjects (e.g., Math, Physics)"
              onChange={(e) => setSubjects(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              className="border rounded-lg p-3 pl-10 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-800 transition"
          >
            Register
          </button>

          {/* Teacher Code */}
          {teacherCode && (
            <div className="mt-4 p-4 bg-green-100 rounded-lg text-green-900 text-center">
              <p className="font-semibold flex justify-center items-center gap-2">
                <FiCopy /> Your Teacher Code
              </p>
              <p className="text-2xl font-bold">{teacherCode}</p>
              <p className="text-sm">Share this with guardians</p>
            </div>
          )}
        </form>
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
