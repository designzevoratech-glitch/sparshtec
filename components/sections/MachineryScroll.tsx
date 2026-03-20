"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const machines = [
  { category: "VMC (CNC)", specs: "up to 1880x900", count: "4 Units" },
  { category: "CNC Turning Center", specs: "Dia 200x500", count: "1 Unit" },
  { category: "Surface Grinding", specs: "800x400 (Kent & Johnshipman)", count: "3 Units" },
  { category: "Cylindrical Grinding", specs: "Micromatic", count: "2 Units" },
  { category: "Milling", specs: "Vertical/Horizontal & DRO", count: "4 Units" },
  { category: "Precision Instruments", specs: "Trimos 600, BoreGuage, Surface Tables", count: "35+ Units" }
];

export default function MachineryScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current || !containerRef.current || !wrapperRef.current) return;

    // Detect width to scroll
    const getScrollAmount = () => {
      let wrapperWidth = wrapperRef.current?.scrollWidth || 0;
      let windowWidth = window.innerWidth;
      return -(wrapperWidth - windowWidth + 100); // 100px buffer
    };

    const ctx = gsap.context(() => {
      const tween = gsap.to(wrapperRef.current, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 10%",
          end: () => `+=${getScrollAmount() * -1}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true
        }
      });

      return () => tween.kill();
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-bg py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[#1B3F6F] opacity-[0.02]" />

      <div ref={containerRef} className="relative w-full h-[60vh] flex flex-col justify-center">
        
        {/* Static Header */}
        <div className="px-6 md:px-12 mb-12 relative z-10 w-fit">
          <div className="text-[11px] uppercase tracking-[2px] text-c1 mb-4 flex items-center gap-3">
            <div className="w-2 h-2 bg-c1" /> Partner Infrastructure
          </div>
          <h2 className="font-display text-[32px] md:text-[56px] leading-[1] text-text">
            Vaishnavi Engineering <br />
            <span className="text-muted">Manufacturing Floor</span>
          </h2>
        </div>

        {/* Scrolling Cards Wrapper */}
        <div 
          ref={wrapperRef} 
          className="flex flex-row items-center gap-6 px-6 md:px-12 w-fit h-[300px]"
        >
          {machines.map((machine, i) => (
            <div 
              key={i} 
              className="w-[300px] h-[250px] md:w-[400px] md:h-[300px] flex-shrink-0 bg-bg2 border border-border p-8 flex flex-col justify-between hover:border-c2/40 transition-colors"
            >
              <div className="text-[10px] uppercase tracking-[3px] text-c2">{machine.count}</div>
              <div>
                <h3 className="font-display text-[24px] md:text-[32px] text-text mb-2 break-words">{machine.category}</h3>
                <p className="text-[13px] text-muted">{machine.specs}</p>
              </div>
              <div className="w-full h-[1px] bg-gradient-to-r from-c2 to-transparent opacity-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
