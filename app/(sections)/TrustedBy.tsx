import React from "react";

function TrustedBy() {
  const companies = ["Stripe", "Vercel", "Shopify", "Linear", "GitHub"];

  return (
    <section className="relative border-t border-white/5 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-white/40">
          Trusted by modern engineering teams
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((company) => (
            <div
              key={company}
              className="text-lg font-semibold text-white/40 transition duration-300 hover:text-white hover:scale-105"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedBy;
