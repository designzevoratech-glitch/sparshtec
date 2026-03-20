"use client";

// Client marquee showing reputed customers from PPT
const clients = [
  "KENNAMETAL INDIA LTD",
  "SAINT GOBAIN SEVA",
  "WEIR MINERALS INDIA",
  "AEROSPACE DEFENSE MFD",
  "INDUSTRIAL AUTOMATION",
  "KENNAMETAL INDIA LTD",
  "SAINT GOBAIN SEVA",
  "WEIR MINERALS INDIA",
];

export default function ClientMarquee() {
  return (
    <section className="w-full bg-c1 py-6 md:py-8 overflow-hidden relative rotate-[-1deg] scale-105 my-24 z-20">
      
      {/* Top/Bottom Borders */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00000030]" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#00000030]" />

      <div className="flex w-[200%] animate-[marquee_20s_linear_infinite]">
        
        <div className="flex w-1/2 justify-around items-center px-4">
          {clients.slice(0, 4).map((client, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="font-display text-[24px] md:text-[36px] font-bold text-[#080C0F] tracking-[2px] whitespace-nowrap">
                {client}
              </span>
              {i < 3 && <div className="w-3 h-3 bg-[#080C0F] rounded-full" />}
            </div>
          ))}
        </div>

        <div className="flex w-1/2 justify-around items-center px-4">
          {clients.slice(4).map((client, i) => (
            <div key={`dup-${i}`} className="flex items-center gap-8">
              <span className="font-display text-[24px] md:text-[36px] font-bold text-[#080C0F] tracking-[2px] whitespace-nowrap">
                {client}
              </span>
              {i < 3 && <div className="w-3 h-3 bg-[#080C0F] rounded-full" />}
            </div>
          ))}
        </div>

      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
