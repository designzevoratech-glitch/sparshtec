import { Cpu, Network, ShieldCheck, Zap } from "lucide-react";

const expertiseAreas = [
  {
    num: "01",
    icon: <Cpu size={24} className="text-c1" />,
    title: "Edge Compute nodes",
    desc: "Deploy processing power directly where data is generated. Our resilient edge nodes reduce latency to microseconds, ensuring immediate localized response to critical production anomalies."
  },
  {
    num: "02",
    icon: <Network size={24} className="text-c1" />,
    title: "Mesh Networking",
    desc: "Industrial-grade wireless and wired topologies that self-heal. We build communications layers resistant to extreme interference, dropping packet loss to structural zero."
  },
  {
    num: "03",
    icon: <ShieldCheck size={24} className="text-c1" />,
    title: "Predictive QA",
    desc: "Merging sensor fusion with deep learning. We predict tolerances before parts are machined, detecting micro-fractures and thermal fatigue entirely autonomously."
  },
  {
    num: "04",
    icon: <Zap size={24} className="text-c1" />,
    title: "Power Dynamics",
    desc: "Regenerative smart-grids for heavy industry. Capture, store, and intelligently route mechanical kinetic energy back into the primary production lifecycle."
  }
];

export default function ExpertiseGrid() {
  return (
    <section id="expertise" className="w-full bg-border py-4 md:py-[1px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px]">
        {expertiseAreas.map((area) => (
          <div 
            key={area.num}
            className="group relative bg-bg2 p-8 md:p-12 overflow-hidden transition-colors duration-500 hover:bg-[#00F0FF06]"
          >
            {/* Top Border Reveal */}
            <div className="absolute top-0 right-0 h-[2px] w-full bg-c1 translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-10" />

            {/* Large BG Number */}
            <div className="absolute top-6 right-8 font-display text-[64px] leading-none text-c2 opacity-5 pointer-events-none select-none transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-2">
              {area.num}
            </div>

            {/* Icon */}
            <div className="w-[52px] h-[52px] border border-c2/20 flex items-center justify-center mb-8 bg-surface/50 group-hover:border-c1/40 transition-colors duration-500">
              {area.icon}
            </div>

            {/* Content */}
            <h3 className="font-display text-[20px] text-text mb-4">
              {area.title}
            </h3>
            <p className="text-[13px] text-muted leading-[1.7] max-w-[420px] relative z-10">
              {area.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
