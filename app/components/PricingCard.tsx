import React from 'react'

interface PricingCardProps {
  title: string
  price: string
  features: string[]
  button: string
  highlight?: boolean
}
function PricingCard({ title, price, features, button, highlight }: PricingCardProps) {
  return (
    <div
      className={`rounded-3xl border p-8 backdrop-blur-xl transition
      ${highlight
        ? "border-indigo-500 bg-indigo-500/10 scale-105"
        : "border-white/10 bg-white/5"
      }`}
    >

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <div className="mt-4 text-4xl font-bold text-white">
        {price}
        <span className="text-sm text-white/60">
          /month
        </span>
      </div>

      <ul className="mt-6 space-y-3 text-white/70">
        {features.map((feature) => (
          <li key={feature}>
            ✓ {feature}
          </li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full rounded-xl py-3 font-medium transition
        ${highlight
          ? "bg-indigo-600 hover:bg-indigo-500 text-white"
          : "bg-white/10 hover:bg-white/20 text-white"
        }`}
      >
        {button}
      </button>

    </div>
  )
}

export default PricingCard