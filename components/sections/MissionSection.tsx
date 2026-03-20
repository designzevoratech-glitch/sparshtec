import { Check } from "lucide-react";

const missionItems = [
  "Zero-latency logic processing at the industrial edge.",
  "Seamless integration with legacy SCADA systems.",
  "Autonomous thermal and predictive maintenance.",
  "Defect elimination through AI-driven vision analysis."
];

export default function MissionSection() {
  return (
    <section id="mission" className="w-full bg-bg2">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        
        {/* Left Column */}
        <div className="px-8 py-16 md:p-[120px_80px] border-b md:border-b-0 md:border-r border-border flex flex-col justify-center">
          <div className="text-[11px] text-c2-light tracking-[3px] uppercase mb-8">
            MISSION & VISION
          </div>
          
          <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] text-text mb-8">
            We bridge the gap <br />
            between physical <br />
            machinery and <br />
            <span className="text-c1-light">digital intelligence.</span>
          </h2>
          
          <p className="text-[14px] text-muted leading-[1.7] max-w-[400px] mb-12">
            SPARSHTec transforms standard production lines into aware, adaptive, and highly efficient autonomous systems. We do not just upgrade hardware; we redefine what the industrial layer is capable of.
          </p>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-c1 flex items-center justify-center">
                <span className="text-[#080C0F] font-bold text-xs">ST</span>
              </div>
            </div>
            <div>
              <div className="text-[12px] uppercase tracking-wider text-text font-bold">SPARSHTec India</div>
              <div className="text-[11px] text-muted tracking-wider">Est. 2018</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="px-8 py-16 md:p-[120px_80px] flex flex-col justify-center bg-bg/50 md:bg-transparent">
          <div className="text-[11px] text-c2-light tracking-[3px] uppercase mb-10">
            CORE OBJECTIVES
          </div>

          <div className="flex flex-col">
            {missionItems.map((item, i) => (
              <div 
                key={i} 
                className="group flex flex-row items-center gap-5 py-6 border-b border-border last:border-b-0 hover:border-c1/30 transition-colors duration-300"
              >
                <div className="flex-shrink-0 w-6 h-6 border border-c1 flex items-center justify-center group-hover:bg-c1/10 transition-colors">
                  <Check size={14} className="text-c1" />
                </div>
                <p className="text-[14px] text-text leading-[1.5]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
