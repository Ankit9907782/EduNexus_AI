// import { useParams } from "react-router-dom";
// import Chat from "../component/Chat";

// export default function ChatPage() {
//   const { studentId } = useParams();

//   const teacherId = localStorage.getItem("teacherId");
//   const isTeacher = !!teacherId;

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-xl font-bold mb-4">
//         {isTeacher ? "Chat with Guardian" : "Chat with Teacher"}
//       </h2>

//       <Chat
//         studentId={studentId}
//         senderRole={isTeacher ? "teacher" : "guardian"}
//         senderId={isTeacher ? teacherId : undefined}
//       />
//     </div>
//   );
// }






import { useParams } from "react-router-dom";
import Chat from "../component/Chat";

export default function ChatPage() {
  const { studentId, role } = useParams();

  const senderId =
    role === "teacher"
      ? localStorage.getItem("teacherId")
      : localStorage.getItem("guardianId");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-xl font-bold mb-4 text-center">
        {role === "teacher"
          ? "Chat with Guardian"
          : "Chat with Teacher"}
      </h2>

      <Chat
        studentId={studentId}
        senderRole={role}
        senderId={senderId}
      />
    </div>
  );
}