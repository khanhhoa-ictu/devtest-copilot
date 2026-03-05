import React from "react";
import TypingDemo from "../components/TypingDemo";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F19] pt-32 pb-24">
      {/* Background Glow */}
      <div className="absolute inset-0 ">
        <div className="absolute top-0 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-purple-500/30 blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 h-100 w-100 rounded-full bg-blue-500/30 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl leading-tight">
            Ship Production-Ready Code. <br />
            <span className="bg-linear-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              With AI.
            </span>
          </h1>

          <div className="max-w-xl mx-auto mt-6">
            <TypingDemo />
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button className="rounded-lg bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90">
              Get Started
            </button>

            <button className="rounded-lg border border-white/20 px-6 py-3 text-sm text-white/80 hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Code Window */}
        <div className="relative">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
            {/* Top bar */}
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <pre className="p-6 text-sm text-white/80">
              {`const data = await fetch("/api/user")

// 💡 CodePilot Suggestion:
const data = await fetch("/api/user", {
  cache: "no-store"
})`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
