// import { Routes, Route } from "react-router-dom";
// import Navbar from "./component/Navbar";
// import Home from "./pages/Home";
// import Footer from "./component/Footer";
// import LoginTeacher from "./pages/auth/LoginTeacher";
// import TeacherDashboard from "./pages/TeacherDashboard";
// import LoginGuardian from "./pages/auth/LoginGuardian";
// import RegisterTeacher from "./pages/auth/RegisterTeacher";
// import RegisterStudent from "./pages/auth/RegisterStudent";

// export default function App() {
//   return (
//     <div className="flex flex-col h-full">
//       <Navbar />

//       {/* Main content fills remaining height */}
//       <main className="flex-1 relative overflow-hidden">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login/teacher" element={<LoginTeacher />} />
//           <Route path="/login/guardian" element={<LoginGuardian />} />
//           <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
//           <Route path="/register/teacher" element={<RegisterTeacher />} />
//           <Route path="/register/student" element={<RegisterStudent />} />
//         </Routes>
//       </main>

//       <Footer />
//     </div>
//   );
// }


import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Footer from "./component/Footer";
import LoginTeacher from "./pages/auth/LoginTeacher";
import TeacherDashboard from "./pages/TeacherDashboard";
import GuardianDashboard from "./pages/GuardianDashboard";
import HomeWork from "./pages/HomeWork";
import Student from "./pages/Student"; 
import Fees from "./pages/Fees";
import ChatPage from "./pages/ChatPage";

import TeacherConfirmation from "./pages/TeacherConfirmation";
import AIChatPage from "./pages/AIChatPage";
import InterviewRoom from "./pages/InterviewRoom";

import ViewDailyResult from "./pages/ViewDailyResult";
import LoginGuardian from "./pages/auth/LoginGuardian";
import RegisterTeacher from "./pages/auth/RegisterTeacher";
import RegisterStudent from "./pages/auth/RegisterStudent";
import { Toaster } from "react-hot-toast";

export default function App() {
  const location = useLocation();

  // Check if current route is teacher dashboard
  const isTeacherDashboard = location.pathname.startsWith("/teacher");

  return (
    <div className="flex flex-col h-full">
      <Toaster position="top-right" reverseOrder={false} />
      {/* Navbar only for non-dashboard pages */}
      {!isTeacherDashboard && <Navbar />}

      <main className="flex-1 relative overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teacher/students" element={<Student />} />
          <Route path="/daily-results/:studentId" element={<ViewDailyResult/>} />
          <Route path="/homework/:studentId" element={<HomeWork/>} />
          <Route path="/fees/:studentId" element={<Fees/>} />
          <Route path="/fees-Confirmation/:studentId" element={<TeacherConfirmation/>} />
          <Route path="/chat/:role/:studentId" element={<ChatPage />} /> />
          <Route path="/ai-chat/:studentId" element={<AIChatPage />} />
           <Route path="/ai-interview" element={<InterviewRoom />} />
          
           
          <Route path="/login/teacher" element={<LoginTeacher />} />
          <Route path="/login/guardian" element={<LoginGuardian />} />
          <Route path="/register/teacher" element={<RegisterTeacher />} />
          <Route path="/register/student" element={<RegisterStudent />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/guardian/dashboard" element={<GuardianDashboard/>} />

        </Routes>
      </main>

      {/* Footer only for non-dashboard pages */}
      {!isTeacherDashboard && <Footer />}
    </div>
  );
}
