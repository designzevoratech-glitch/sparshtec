"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/sections/CTASection";

const missionPoints = [
  "To design and develop innovative automation systems that improve productivity and precision.",
  "To integrate mechanical, electrical, and digital technologies into seamless industrial solutions.",
  "To nurture a culture of continuous improvement, collaboration, and quality excellence.",
  "To contribute to India's journey toward advanced and sustainable manufacturing."
];

const partnersList = [
  {
    name: "Kennametal India Ltd",
    items: "Fixtures Plates, SPM fixtures, Spindle Items, Feed drives, Bearing Housings, Weldments (accuracy from 0.002 to 0.01)"
  },
  {
    name: "Saint Gobain Seva Engineering Pvt Ltd",
    items: "All types of parts like shafts, bearing shafts, change plates, weldments, brackets, Bearing Housings used in Glass making machines"
  },
  {
    name: "Weir Minerals India Pvt Ltd",
    items: "Weir Rings, Balance Drum Bush, Oil thrower, Ring Nuts, Thrust collar"
  }
];

export default function AboutPage() {
  return (
    <main className="w-full bg-bg text-text selection:bg-c1 selection:text-[#080C0F] pt-[64px] min-h-screen flex flex-col">
      <Navbar />
      
      {/* Header */}
      <section className="py-24 px-6 md:px-12 bg-bg2 border-b border-border">
        <div className="max-w-[800px] mx-auto text-center">
          <div className="text-[11px] text-c2-light tracking-[3px] uppercase mb-6 inline-block border border-c2/20 px-4 py-2 rounded-full">
            ABOUT US
          </div>
          <h1 className="font-display text-[48px] md:text-[72px] leading-tight mb-8">
            Pioneers of <br/>
            <span className="text-c1">Robust, Reliable</span> <br/>
            Design Engineering
          </h1>
          <p className="text-muted text-[15px] leading-[1.8] max-w-[600px] mx-auto">
            Established in 2025, by veterans with an average experience of 20+ years, SPARSHTec is committed to modernizing industrial output.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 max-w-[1200px] mx-auto mt-8">
        <div>
          <h2 className="text-[32px] font-display text-text mb-8 border-b border-border pb-4">Our Mission</h2>
          <ul className="space-y-6">
            {missionPoints.map((point, idx) => (
              <li key={idx} className="flex gap-4">
                <div className="w-[6px] h-[6px] rounded-full bg-c1 flex-shrink-0 mt-2" />
                <p className="text-[15px] text-muted leading-[1.7]">{point}</p>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-bg3 border border-border p-10 flex flex-col justify-center">
          <div className="text-[12px] uppercase tracking-[2px] text-c2 mb-4">Manufacturing Partner</div>
          <h3 className="font-display text-[28px] text-text mb-6">Vaishnavi Engineering</h3>
          <p className="text-[14px] text-muted leading-[1.7] mb-8">
            We partner with industry-leading manufacturers to ensure absolute precision. Our production machinery includes multiple CNC Turning Centers, VMCs, and Grinding Machines capable of 0.004 grade surface accuracy.
          </p>
          <div className="space-y-6">
            <div className="text-[11px] uppercase tracking-wider text-text font-bold mb-4 border-b border-border pb-2">Reputed Customers</div>
            {partnersList.map((client, idx) => (
              <div key={idx}>
                <div className="text-[14px] text-c1 mb-1">{client.name}</div>
                <div className="text-[12px] text-muted leading-relaxed">{client.items}</div>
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
