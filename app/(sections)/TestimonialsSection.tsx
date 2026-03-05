import React from 'react'
import TestimonialCard from '../components/TestimonialCard'

function TestimonialsSection() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-6xl">

        <h2 className="text-center text-4xl font-bold text-white">
          Loved by Developers
        </h2>

        <p className="mt-4 text-center text-white/60">
          Thousands of developers rely on our AI every day.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <TestimonialCard
            quote="This AI saved me hours debugging complex React issues."
            name="John Carter"
            role="Senior Engineer"
          />

          <TestimonialCard
            quote="The best coding assistant I've used so far."
            name="Sarah Kim"
            role="Tech Lead"
          />

          <TestimonialCard
            quote="Feels like having a senior dev pair programming with me."
            name="Alex Rivera"
            role="Startup Founder"
          />

        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection