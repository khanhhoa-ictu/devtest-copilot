import { Sparkles } from "lucide-react";

function DemoSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-4xl font-bold text-white">
          See AI Copilot In Action
        </h2>

        <p className="mt-4 text-white/60">
          Ask anything about your code and get instant insights.
        </p>

        {/* Demo Box */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-left shadow-2xl">
          {/* Prompt */}
          <div className="flex items-center gap-3 text-sm text-white/60">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            Prompt
          </div>

          <div className="mt-2 rounded-lg bg-black/40 px-4 py-3 text-white">
            Explain this React hook
          </div>

          {/* AI Response */}
          <div className="mt-6 flex items-center gap-3 text-sm text-white/60">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            AI Response
          </div>

          <pre className="mt-2 rounded-lg bg-black/40 px-4 py-4 text-white/80 font-mono text-sm leading-relaxed">
            {`useEffect(() => {
  const fetchData = async () => {
    const res = await fetch("/api/data")
    const data = await res.json()
    setData(data)
  }

  fetchData()
}, [])`}
          </pre>
        </div>

        <button className="mt-10 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500 transition">
          Try Live Demo
        </button>
      </div>
    </section>
  );
}

export default DemoSection;
