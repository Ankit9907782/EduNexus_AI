import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Vapi from "@vapi-ai/web";
import axios from "axios";

export default function InterviewRoom() {
  const location = useLocation();

  const candidateName = location.state?.candidateName || "User";
  const studentId = location.state?.studentId; // 🔥 from dashboard

  const [isTalking, setIsTalking] = useState(false);
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [score, setScore] = useState(null);

  const vapiRef = useRef(null);
  const outputBufferRef = useRef("");
  const isScoreSentRef = useRef(false); // 🔥 prevent duplicate API calls

  // 🎤 START INTERVIEW
  const startInterview = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log("🎤 Mic granted");

      const vapi = new Vapi("58e3b1ac-c8f1-4cf7-9962-339dbd304afb");
      vapiRef.current = vapi;

      setScore(null);
      setIsTalking(true);
      outputBufferRef.current = "";
      isScoreSentRef.current = false;

      vapi.on("message", async (message) => {
        // console.log("📩 Message:", message);

        // 🎙️ Detect speaking animation
        if (message.type === "speech-update") {
          if (message.role === "assistant") {
            setIsAISpeaking(message.status === "started");
          }
          if (message.role === "user") {
            setIsUserSpeaking(message.status === "started");
          }
        }

        // 🏆 SCORE DETECTION
        if (message.type === "model-output") {
          outputBufferRef.current += message.output;

          const match = outputBufferRef.current.match(
            /Overall Communication Score:\s*(\d{1,3})%/i
          );

          if (match && !isScoreSentRef.current) {
            const finalScore = parseInt(match[1], 10);

            console.log("🏆 Final Score Detected:", finalScore);

            setScore(finalScore);
            isScoreSentRef.current = true;

            // 🔥 SEND TO BACKEND
            try {
              const res = await axios.post(
                "http://localhost:5000/api/messages/save-score",
                {
                  studentId,
                  score: finalScore,
                }
              );

              console.log("✅ Score saved:", res.data);
            } catch (err) {
              console.error("❌ Backend error:", err);
            }
          }
        }
      });

      vapi.on("call-end", () => {
        console.log("📴 Call ended");
        setIsTalking(false);
        setIsAISpeaking(false);
        setIsUserSpeaking(false);
      });

      vapi.on("error", (err) => {
        console.error("🚨 Vapi error:", err);
        setIsTalking(false);
      });

      await vapi.start("45322473-4da5-45e9-bf7c-37977e3630bd");
    } catch (err) {
      console.error("❌ Failed:", err);
      setIsTalking(false);
    }
  };

  // 🛑 STOP INTERVIEW
  const stopInterview = () => {
    vapiRef.current?.stop();
    setIsTalking(false);
    setIsAISpeaking(false);
    setIsUserSpeaking(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-10">
        🎤 AI Communication Interview
      </h1>

      {/* Main Layout */}
      <div className="flex items-center justify-center gap-20 w-full max-w-5xl">

        {/* LEFT - AI */}
        <div className="flex flex-col items-center">
          <div
            className={`w-36 h-36 rounded-full flex items-center justify-center bg-green-500 text-5xl font-bold shadow-lg transition-all duration-300
            ${isAISpeaking ? "animate-pulse scale-110" : ""}`}
          >
            🤖
          </div>
          <p className="mt-4 text-lg">AI Interviewer</p>
        </div>

        {/* CENTER - SCORE */}
        <div className="bg-gray-900 px-12 py-10 rounded-2xl shadow-lg text-center">
          <p className="text-xl mb-2">Overall Score</p>

          <h2 className="text-6xl font-bold text-green-400">
            {score !== null ? `${score}%` : "--"}
          </h2>
        </div>

        {/* RIGHT - USER */}
        <div className="flex flex-col items-center">
          <div
            className={`w-36 h-36 rounded-full flex items-center justify-center bg-blue-500 text-5xl font-bold shadow-lg transition-all duration-300
            ${isUserSpeaking ? "animate-pulse scale-110" : ""}`}
          >
            {candidateName[0]}
          </div>
          <p className="mt-4 text-lg">{candidateName}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex gap-6">
        {!isTalking ? (
          <button
            onClick={startInterview}
            className="bg-green-500 px-8 py-4 rounded-xl text-xl"
          >
            Start Interview
          </button>
        ) : (
          <button
            onClick={stopInterview}
            className="bg-red-500 px-8 py-4 rounded-xl text-xl"
          >
            Stop Interview
          </button>
        )}
      </div>
    </div>
  );
}
