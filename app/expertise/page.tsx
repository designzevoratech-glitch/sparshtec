"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";
import ExpertiseGrid from "@/components/sections/ExpertiseGrid";

// Extra sections derived from PPT
const aerospacePoints = [
  "Primary Structure Design: Wing, fuselage & empennage development using CATIA V5",
  "Structural Analysis: Static, fatigue & damage tolerance using ANSYS/NASTRAN",
  "Composite Development: CFRP design, ply layup definition",
  "DFMA & Assembly: Tolerance analysis, shop-floor support",
  "PLM & Change Control: ECR/ECO management via Teamcenter/ENOVIA",
  "UAV & Defense: Lightweight design, rapid development for defense platforms"
];

const generalCapabilities = [
  { title: "Faster Turnaround", desc: "Accelerated design & analysis cycles" },
  { title: "First-Time-Right", desc: "Aerospace-compliant quality standards" },
  { title: "Optimized Solutions", desc: "Weight, cost & manufacturability improvements" },
  { title: "Risk Reduction", desc: "Lower development & certification risk" }
];

export default function ExpertisePage() {
  return (
    <main className="w-full bg-bg text-text selection:bg-c1 selection:text-[#080C0F] pt-[64px] min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="py-24 px-6 md:px-12 bg-bg2 text-center border-b border-border">
        <h1 className="font-display text-[48px] md:text-[72px] leading-tight mb-6">
          <span className="text-c2">Aerospace</span> & Industrial <br/>
          Engineering Excellence
        </h1>
        <p className="text-muted text-[15px] max-w-[600px] mx-auto">
          Delivering compliant, optimized structural solutions from design through certification.
        </p>
      </section>

      {/* Existing Grid */}
      <ExpertiseGrid />

      {/* Aerospace Deep Dive */}
      <section className="py-24 px-6 md:px-12 bg-bg3 border-y border-border">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <div className="text-[11px] uppercase tracking-[2px] text-c1 mb-4">Aero Infrastructure</div>
            <h2 className="text-[32px] font-display text-text mb-8">Aerospace Capabilities</h2>
            <ul className="space-y-4">
              {aerospacePoints.map((pt, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="w-[6px] h-[6px] rounded-full bg-c2 flex-shrink-0 mt-2" />
                  <p className="text-[14px] text-muted">{pt}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {generalCapabilities.map((cap, i) => (
              <div key={i} className="bg-bg2 border border-border p-6 hover:border-c1/30 transition-colors">
                <div className="text-c1 font-bold text-[18px] mb-2">{cap.title}</div>
                <div className="text-muted text-[13px] leading-[1.6]">{cap.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-auto">
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
