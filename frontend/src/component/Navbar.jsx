// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";


// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-white/80 backdrop-blur-md shadow-md fixed w-full z-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex justify-between items-center h-16">

//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2">
//   <img
//     src={logo}
//     alt="EduTrack Logo"
//     className="h-12 w-21 object-contain"
//   />
//   {/* <span className="text-2xl font-bold text-indigo-600">
//     EduTrack
//   </span> */}
// </Link>


//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-6">
//             <Link className="nav-link" to="/teacher-register">
//               Teacher Register
//             </Link>
//             <Link className="nav-link" to="/teacher-login">
//               Teacher Login
//             </Link>
//             <Link className="nav-link" to="/guardian-login">
//               Guardian Login
//             </Link>
//             <Link
//               to="/student-register"
//               className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
//             >
//               Student Register
//             </Link>
//           </div>

//           {/* Mobile Button */}
//           <button
//             onClick={() => setOpen(!open)}
//             className="md:hidden text-gray-700"
//           >
//             {open ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
//           <Link onClick={() => setOpen(false)} to="/teacher-register" className="block nav-link">
//             Teacher Register
//           </Link>
//           <Link onClick={() => setOpen(false)} to="/teacher-login" className="block nav-link">
//             Teacher Login
//           </Link>
//           <Link onClick={() => setOpen(false)} to="/guardian-login" className="block nav-link">
//             Guardian Login
//           </Link>
//           <Link
//             onClick={() => setOpen(false)}
//             to="/student-register"
//             className="block text-center px-4 py-2 rounded-lg bg-indigo-600 text-white"
//           >
//             Student Register
//           </Link>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">EduTrack AI</Link>

        <div className="space-x-4">
          <Link to="/login-teacher" className="px-4 py-2 rounded hover:bg-blue-800 transition">Teacher Login</Link>
          <Link to="/login-guardian" className="px-4 py-2 rounded hover:bg-blue-800 transition">Guardian Login</Link>
          <Link to="/register-teacher" className="px-4 py-2 rounded bg-white text-blue-700 hover:bg-gray-100 transition">Register</Link>
        </div>
      </div>
    </nav>
  );
}
