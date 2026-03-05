import React from 'react'
import PricingCard from '../components/PricingCard'

function PricingSection() {
  return (
    <section className="py-32 px-6" id='pricing'>
      <div className="mx-auto max-w-6xl">

        <h2 className="text-center text-4xl font-bold text-white">
          Simple Pricing
        </h2>

        <p className="mt-4 text-center text-white/60">
          Start for free. Upgrade when you need more power.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <PricingCard
            title="Free"
            price="$0"
            features={[
              "Basic AI code explain",
              "10 prompts per day",
              "Community support"
            ]}
            button="Get Started"
          />

          <PricingCard
            title="Pro"
            price="$19"
            highlight
            features={[
              "Unlimited AI prompts",
              "Bug detection",
              "Code generation",
              "Refactor suggestions"
            ]}
            button="Upgrade to Pro"
          />

          <PricingCard
            title="Team"
            price="$49"
            features={[
              "Everything in Pro",
              "Team workspace",
              "Shared AI knowledge",
              "Priority support"
            ]}
            button="Contact Sales"
          />

        </div>

      </div>
    </section>
  )
}

export default PricingSection