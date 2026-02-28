// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import socket from "../socket";

// const Chat = ({ studentId, senderRole, senderId }) => {
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const messagesEndRef = useRef(null);

//   // Join room
//   useEffect(() => {
//     socket.emit("joinRoom", studentId);

//     socket.on("receiveMessage", (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     });

//     return () => {
//       socket.off("receiveMessage");
//     };
//   }, [studentId]);

//   // Load old messages
//   useEffect(() => {
//     async function loadMessages() {
//       const res = await axios.get(
//         `http://localhost:5000/api/messages/${studentId}`
//       );
//       setMessages(res.data);
//     }
//     loadMessages();
//   }, [studentId]);

//   // Auto scroll to bottom
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSend = async () => {
//     if (!text.trim()) return;

//     const messageData = {
//       studentId,
//       senderRole,
//       senderId,
//       text
//     };

//     const res = await axios.post(
//       "http://localhost:5000/api/messages",
//       messageData
//     );

//     socket.emit("sendMessage", res.data);

//     setText("");
//   };

//   return (
//     <div className="flex flex-col h-[600px] max-w-xl mx-auto shadow-lg rounded-lg overflow-hidden border bg-gray-100">

//       {/* Header */}
//       <div className="bg-green-600 text-white px-4 py-3 font-semibold text-lg">
//         {senderRole === "teacher" ? "Guardian" : "Teacher"}
//       </div>

//       {/* Messages Area */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[#e5ddd5]">

//         {messages.map((msg) => {
//           const isMe = msg.senderRole === senderRole;

//           return (
//             <div
//               key={msg._id}
//               className={`flex ${isMe ? "justify-end" : "justify-start"}`}
//             >
//               <div
//                 className={`px-4 py-2 rounded-lg max-w-xs shadow text-sm ${
//                   isMe
//                     ? "bg-green-300 rounded-br-none"
//                     : "bg-white rounded-bl-none"
//                 }`}
//               >
//                 <p>{msg.text}</p>
//                 <div className="text-[10px] text-gray-600 text-right mt-1">
//                   {new Date(msg.createdAt).toLocaleTimeString([], {
//                     hour: "2-digit",
//                     minute: "2-digit"
//                   })}
//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Area */}
//       <div className="flex items-center gap-2 p-3 bg-white border-t">
//         <input
//           type="text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           placeholder="Type a message"
//           className="flex-1 border rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-green-400"
//         />
//         <button
//           onClick={handleSend}
//           className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Chat;







import { useEffect, useRef, useState } from "react";
import axios from "axios";
import socket from "../socket";

const Chat = ({ studentId, senderRole, senderId, studentName = "Student Name", teacherName = "Teacher Name" }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);

  const chatWith = senderRole === "teacher" ? "Guardian" : "Teacher";

  // Join socket
  useEffect(() => {
    socket.emit("joinRoom", studentId);

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, [studentId]);

  // Load messages
  useEffect(() => {
    async function loadMessages() {
      const res = await axios.get(
        `http://localhost:5000/api/messages/${studentId}`
      );
      setMessages(res.data);
    }
    loadMessages();
  }, [studentId]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!text.trim()) return;

    const messageData = {
      studentId,
      senderRole,
      senderId,
      text
    };

    const res = await axios.post(
      "http://localhost:5000/api/messages",
      messageData
    );

    socket.emit("sendMessage", res.data);
    setText("");
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">

      {/* SIDEBAR */}
      <div className="hidden md:flex w-72 bg-white/70 backdrop-blur-2xl border-r border-white/40 shadow-xl flex-col p-6">

        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800">
            {studentName}
          </h2>
          <p className="text-sm text-gray-500">Student</p>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">
            Teacher
          </h3>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-3 rounded-2xl shadow-md">
            {teacherName}
          </div>
        </div>

        <div className="mt-auto text-xs text-gray-400">
          Student ID: {studentId}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col h-screen">

        {/* HEADER */}
        <div className="px-6 py-4 bg-white/80 backdrop-blur-xl border-b border-white/40 flex justify-between items-center shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">
            Chat with {chatWith}
          </h2>
          <span className="flex items-center gap-2 text-green-500 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Online
          </span>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">

          {messages.map((msg, index) => {
            const isMe =
              msg.senderRole === senderRole &&
              msg.senderId === senderId;

            const gradients = [
              "from-pink-500 to-purple-500",
              "from-indigo-500 to-blue-500",
              "from-green-400 to-teal-500"
            ];

            const bubbleColor = gradients[index % gradients.length];

            return (
              <div
                key={msg._id}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-5 py-3 max-w-[75%] rounded-3xl shadow-xl text-sm transition-all duration-300 hover:scale-105 ${
                    isMe
                      ? `bg-gradient-to-r ${bubbleColor} text-white rounded-br-md`
                      : "bg-white text-gray-800 rounded-bl-md"
                  }`}
                >
                  <p className="break-words">{msg.text}</p>

                  <div
                    className={`text-[10px] mt-2 text-right ${
                      isMe ? "text-white/80" : "text-gray-400"
                    }`}
                  >
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </div>
                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <div className="p-4 bg-white/80 backdrop-blur-xl border-t border-white/40">
          <div className="flex items-center gap-3 bg-white rounded-full px-5 py-3 shadow-lg">

            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1 bg-transparent outline-none text-sm placeholder-gray-400"
            />

            <button
              onClick={handleSend}
              className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-5 py-2 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all duration-200"
            >
              🚀
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Chat;