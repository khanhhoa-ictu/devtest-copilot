import React from 'react'

function CTASection() {
  return (
    <section className="py-32 px-6">

      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-linear-to-br from-indigo-500/20 to-purple-500/10 backdrop-blur-xl p-16 text-center">

        <h2 className="text-4xl font-bold text-white">
          Ready to Code Smarter?
        </h2>

        <p className="mt-4 text-white/70">
          Join thousands of developers using AI Copilot to ship faster.
        </p>

        <button className="mt-8 rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white hover:bg-indigo-500 transition">
          Start Free Trial
        </button>

      </div>

    </section>
  )
}

export default CTASection