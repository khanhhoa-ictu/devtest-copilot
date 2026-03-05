import Image from "next/image";
import Hero from "./(sections)/Hero";
import TrustedBy from "./(sections)/TrustedBy";
import Features from "./(sections)/Features";
import DemoSection from "./(sections)/DemoSection";
import HowItWorks from "./(sections)/HowItWorks";
import MetricsSection from "./(sections)/MetricsSection";
import PricingSection from "./(sections)/PricingSection";
import TestimonialsSection from "./(sections)/TestimonialsSection";
import FAQSection from "./(sections)/FAQSection";
import CTASection from "./(sections)/CTASection";
import Footer from "./(sections)/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black scroll-smooth">
      <Hero />
      <TrustedBy />
      <Features />
      <DemoSection />
      <HowItWorks />
      <MetricsSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
