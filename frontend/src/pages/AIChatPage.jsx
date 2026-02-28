import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function AIChatPage() {
  const { studentId } = useParams();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim()) return;

    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setText("");
    setLoading(true);

    try {
      const res = await axios.post(
        `http://localhost:5000/api/ai/student/${studentId}`,
        { message: text }
      );

      const aiMessage = { role: "ai", content: res.data.reply };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "AI failed. Please try again." }
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen flex bg-gray-50">

      {/* ================= SIDEBAR ================= */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-200 p-6">

        <h2 className="text-xl font-bold text-gray-800 mb-8">
          🎓 EduAnalytics
        </h2>

        <div className="space-y-6 text-sm">

          <div>
            <p className="text-gray-400 mb-1">Student</p>
            <p className="font-medium text-gray-800">ID: {studentId}</p>
          </div>

          <div>
            <p className="text-gray-400 mb-1">AI Model</p>
            <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium">
              Active
            </span>
          </div>

          <div>
            <p className="text-gray-400 mb-1">Analysis Type</p>
            <p className="font-medium text-gray-800">
              Performance + Behavior
            </p>
          </div>

        </div>

        <div className="mt-auto text-xs text-gray-400">
          © 2026 EduAnalytics SaaS
        </div>
      </aside>

      {/* ================= MAIN CHAT AREA ================= */}
      <div className="flex flex-col flex-1">

        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold text-gray-800">
            AI Student Analyst
          </h1>
          <span className="text-sm text-gray-400">
            Real-time Insights
          </span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-16 py-8 space-y-8">

          {messages.map((msg, index) => {
            const isUser = msg.role === "user";

            return (
              <div
                key={index}
                className="flex gap-4 items-start"
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-white text-sm font-bold ${
                    isUser
                      ? "bg-indigo-600"
                      : "bg-gray-800"
                  }`}
                >
                  {isUser ? "U" : "AI"}
                </div>

                {/* Message Bubble */}
                <div className="max-w-2xl">
                  <div
                    className={`px-5 py-4 rounded-xl shadow-sm text-sm leading-relaxed ${
                      isUser
                        ? "bg-indigo-600 text-white"
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white text-sm font-bold">
                AI
              </div>
              <div className="bg-white border border-gray-200 px-5 py-4 rounded-xl shadow-sm text-sm text-gray-500">
                AI is analyzing student data...
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-4 md:px-16">

          <div className="flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-xl">

            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask AI about student's performance, attendance, risk level..."
              className="flex-1 bg-transparent outline-none text-sm"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-50"
            >
              Send
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}