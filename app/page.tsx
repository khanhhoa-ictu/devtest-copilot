import Image from "next/image";
import Hero from "./(sections)/Hero";
import TrustedBy from "./(sections)/TrustedBy";
import Features from "./(sections)/Features";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <TrustedBy />
      <Features />
    </div>
  );
}
