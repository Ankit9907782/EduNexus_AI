// import React from "react";
// import { Link } from "react-router-dom";
// import AiRobot from "../component/AiRobot";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 pt-24">
//       <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between">
        
//         {/* Left Text */}
//         <div className="md:w-1/2 space-y-6">
//           <h1 className="text-5xl font-extrabold text-blue-900">👋 Hi! I’m EduBot</h1>
//           <p className="text-lg text-blue-700">
//             I help track student performance and progress intelligently.
//           </p>
//           <div className="space-x-4">
//             <Link to="/login-teacher" className="px-6 py-3 bg-blue-700 text-white rounded-lg shadow-lg hover:bg-blue-800 transition">Teacher Login</Link>
//             <Link to="/login-guardian" className="px-6 py-3 bg-white text-blue-700 rounded-lg shadow-lg hover:bg-gray-100 transition">Guardian Login</Link>
//           </div>
//         </div>

//         {/* Right AI Robot */}
//         <div className="md:w-1/2 mb-10 md:mb-0">
//           <AiRobot />
//         </div>
//       </div>
//     </div>
//   );
// }


import React from "react";
import aiVideo from "../assets/ai-robot3.mp4"; // replace with your video path

export default function Home() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background video */}
      <video
        src={aiVideo}
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Overlay for readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-blue-900/40 flex flex-col justify-center items-start px-6 md:px-20">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
          👋 Hi! I’m EduBot
        </h1>
        <p className="text-lg md:text-2xl text-white drop-shadow-md mb-6 max-w-xl">
          I help track student performance and progress intelligently.
        </p>
        <div className="space-x-4">
          <a
            href="/login/teacher"
            className="px-6 py-3 bg-blue-700 text-white rounded-lg shadow-lg hover:bg-blue-800 transition"
          >
            Teacher Login
          </a>
          <a
            href="/login/guardian"
            className="px-6 py-3 bg-white text-blue-700 rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            Guardian Login
          </a>
        </div>
      </div>
    </div>
  );
}
