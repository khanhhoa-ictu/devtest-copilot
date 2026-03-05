"use client"

import { TypeAnimation } from "react-type-animation"

export default function FakeEditor() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden">
      
      {/* Editor Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-zinc-800">
        <div className="w-3 h-3 rounded-full bg-red-500"/>
        <div className="w-3 h-3 rounded-full bg-yellow-500"/>
        <div className="w-3 h-3 rounded-full bg-green-500"/>

        <span className="ml-4 text-sm text-zinc-400">
          app/page.tsx
        </span>
      </div>

      {/* Editor Body */}
      <pre className="p-6 font-mono text-sm text-zinc-300 leading-relaxed min-h-80">

        <TypeAnimation
          sequence={[
`import React from "react"

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
`,
            1500,
`        AI Generated Dashboard
      </h1>

      <p className="text-zinc-500">
        Built with Next.js + Tailwind
      </p>
`,
            1500,
`      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Deploy
      </button>
    </div>
  )
}
`,
            2000
          ]}
          speed={70}
          repeat={Infinity}
        />

      </pre>
    </div>
  )
}