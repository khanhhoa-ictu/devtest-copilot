"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingDemo() {
  return (
    <div className="flex gap-2 text-green-400 font-mono">
      <span className="text-zinc-500">$</span>

      <TypeAnimation
        sequence={[
          "build a SaaS with Next.js",
          2000,
          "create AI chatbot with OpenAI",
          2000,
          "debug my React app",
          2000,
        ]}
        speed={70}
        repeat={Infinity}
      />

      <span className="animate-pulse">|</span>
    </div>
  );
}
