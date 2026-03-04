import React from "react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F19] pt-32 pb-24">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl leading-tight">
            Ship Production-Ready Code. <br />
            <span className="bg-linear-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              With AI.
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/70 max-w-xl">
            CodePilot understands your entire codebase, refactors messy logic,
            and fixes bugs instantly — so you can focus on building features.
          </p>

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

            {/* Code */}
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
