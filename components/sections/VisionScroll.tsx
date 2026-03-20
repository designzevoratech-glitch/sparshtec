"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function VisionScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !textRef.current) return;

    // Split text into words for animation (or we can animate lines)
    // Using a simpler clip-path or opacity reveal to avoid needing external SplitText plugins

    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, 
        { 
          opacity: 0.1,
          backgroundPositionX: "100%"
        },
        {
          opacity: 1,
          backgroundPositionX: "0%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-[80vh] flex items-center justify-center bg-bg overflow-hidden py-32 px-6 md:px-12"
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-c1) 0%, transparent 60%)'
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent to-c2/50" />

      <h2 
        ref={textRef}
        className="font-display text-[clamp(32px,5vw,72px)] leading-[1.2] text-center max-w-[1200px] font-medium"
        style={{
          background: 'linear-gradient(to right, var(--color-text) 50%, rgba(255,255,255,0.1) 50%)',
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundPositionX: '100%'
        }}
      >
        We engineer robust, reliable solutions—merging <span className="text-c1" style={{ WebkitTextFillColor: 'var(--color-c1)' }}>mechanical precision</span> with <span className="text-c2" style={{ WebkitTextFillColor: 'var(--color-c2)' }}>digital intelligence</span> to redefine the industrial standard.
      </h2>
    </section>
  );
}
