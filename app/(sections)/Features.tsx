import {
  Code2,
  Sparkles,
  Bug,
  Cpu,
  Wand2,
  Layers,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

function Features() {
  const features = [
    {
      icon: Code2,
      title: "Smart Refactor",
      description: "Automatically improve messy legacy code.",
    },
    {
      icon: Bug,
      title: "Bug Detection",
      description: "Identify potential runtime errors instantly.",
    },
    {
      icon: Sparkles,
      title: "AI Explain",
      description: "Understand complex functions in seconds.",
    },
    {
      icon: Wand2,
      title: "Code Generation",
      description: "Generate production-ready components.",
    },
    {
      icon: Cpu,
      title: "Context Awareness",
      description: "Understands your entire project structure.",
    },
    {
      icon: Layers,
      title: "Multi-language",
      description: "Supports TS, JS, Python, Go and more.",
    },
  ];
  return (
    <section
      id="features"
      className="relative border-t border-white/5 py-32 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_40%)]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Title */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Powerful AI Capabilities
          </h2>
          <p className="mt-4 text-white/60">
            Designed for developers who ship fast and demand quality.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-20 grid auto-rows-[200px] gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Large Card */}
          <div className="group col-span-2 row-span-2 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-indigo-500/40 hover:shadow-[0_0_60px_rgba(99,102,241,0.15)]">
            <Code2 className="h-8 w-8 text-indigo-400" />
            <h3 className="mt-6 text-xl font-semibold text-white">
              Smart Refactor
            </h3>
            <p className="mt-4 text-white/60 max-w-md">
              Automatically clean up legacy code, remove duplication, and
              improve readability across your entire codebase.
            </p>
          </div>

          {/* Normal */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <Bug className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Bug Detection
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Identify runtime issues before they hit production.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <GitBranch className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Real-time Pair Programming
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Get live inline AI suggestions while typing.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <ShieldCheck className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Security & Best Practices
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Detect vulnerabilities and enforce coding standards.
            </p>
          </div>

          {/* Tall Card */}
          <div className="row-span-2 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <Sparkles className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              AI Explain
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Instantly understand complex business logic and unfamiliar code in
              seconds.
            </p>
          </div>

          {/* Wide Card */}
          <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <Wand2 className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Code Generation
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Generate production-ready components, hooks, and API routes
              directly from prompts.
            </p>
          </div>

          {/* Normal */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-indigo-500/40">
            <Cpu className="h-6 w-6 text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Context Awareness
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Understands your entire project structure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
