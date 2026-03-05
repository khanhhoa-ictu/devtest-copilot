import { Github, MessageSquare, Rocket } from "lucide-react";
import React from "react";

function HowItWorks() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-bold text-white">
          How It Works
        </h2>

        <p className="mt-4 text-center text-white/60">
          Start using AI Copilot in minutes
        </p>

        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {/* Step 1 */}
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600/20">
              <Github className="h-6 w-6 text-indigo-400" />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Connect Your Repo
            </h3>

            <p className="mt-3 text-white/60">
              Import your GitHub repository and let AI understand your project.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600/20">
              <MessageSquare className="h-6 w-6 text-indigo-400" />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Ask Anything
            </h3>

            <p className="mt-3 text-white/60">
              Query your codebase with natural language.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600/20">
              <Rocket className="h-6 w-6 text-indigo-400" />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              Ship Faster
            </h3>

            <p className="mt-3 text-white/60">
              Get instant fixes, refactors and improvements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
