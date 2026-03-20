"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamGrid from "@/components/sections/TeamGrid";
import CTASection from "@/components/sections/CTASection";

export default function TeamPage() {
  return (
    <main className="w-full bg-bg text-text selection:bg-c1 selection:text-[#080C0F] pt-[64px] min-h-screen flex flex-col">
      <Navbar />

      <section className="py-24 px-6 md:px-12 bg-bg text-center border-b border-border">
        <h1 className="font-display text-[48px] md:text-[64px] leading-tight mb-6">
          The Minds <br/> Behind The <span className="text-c1">Machine</span>
        </h1>
        <p className="text-muted text-[15px] max-w-[600px] mx-auto">
          Built by veterans with decades of expertise spanning semiconductor integration, computational complexity theory, and heavy mechanical systems.
        </p>
      </section>

      <TeamGrid />

      <div className="mt-auto">
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
