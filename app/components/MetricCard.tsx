import React from 'react'

function MetricCard({ number, label }:{ number: string; label: string; }) {
  return (
     <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center transition hover:border-indigo-500/40">

      <div className="text-4xl font-bold text-indigo-400">
        {number}
      </div>

      <p className="mt-3 text-white/60">
        {label}
      </p>

    </div>
  )
}

export default MetricCard