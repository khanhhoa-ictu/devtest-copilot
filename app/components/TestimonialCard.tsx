import React from 'react'

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
}
function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
     <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

      <p className="text-white/80 leading-relaxed">
        “{quote}”
      </p>

      <div className="mt-6 flex items-center gap-3">

        <div className="h-10 w-10 rounded-full bg-indigo-500/30" />

        <div>
          <div className="text-sm font-semibold text-white">
            {name}
          </div>
          <div className="text-xs text-white/60">
            {role}
          </div>
        </div>

      </div>

    </div>
  )
}

export default TestimonialCard