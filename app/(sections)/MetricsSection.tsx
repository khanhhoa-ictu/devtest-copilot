import React from 'react'
import MetricCard from '../components/MetricCard'

function MetricsSection() {
  return (
    <section className="py-28 px-6">
      <div className="mx-auto max-w-6xl">

        <h2 className="text-center text-4xl font-bold text-white">
          Performance That Speaks
        </h2>

        <p className="mt-4 text-center text-white/60">
          Developers worldwide trust our AI to accelerate coding.
        </p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          <MetricCard
            number="50K+"
            label="Active Developers"
          />

          <MetricCard
            number="1M+"
            label="Lines of Code Analyzed"
          />

          <MetricCard
            number="95%"
            label="Bug Detection Accuracy"
          />

          <MetricCard
            number="3x"
            label="Faster Development"
          />

        </div>

      </div>
    </section>
  )
}

export default MetricsSection