import React from "react";
import robotImage from "../assets/ai-robot1.jpg";

export default function AiRobot() {
  return (
    <div className="flex items-center justify-center">
      <img src={robotImage} alt="AI Robot" className="w-60 md:w-80 animate-bounce" />
    </div>
  );
}
