"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CTASection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current) return;

    gsap.utils.toArray('.reveal-cta').forEach((el: any) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power2.out',
          scrollTrigger: { 
            trigger: el, 
            start: 'top 85%' 
          }
        }
      );
    });
  }, []);

  return (
    <section 
      id="contact"
      ref={containerRef}
      className="relative w-full min-h-[70vh] flex items-center justify-center bg-bg overflow-hidden py-24 px-6 md:px-12 object-contain"
    >
      {/* Two glow orbs (CSS, no JS) */}
      <div 
        className="absolute w-[500px] h-[500px] pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, var(--color-c2-dim) 0%, transparent 60%)',
          top: '50%',
          left: '30%',
          transform: 'translate(-50%, -50%)',
          animation: 'pulseGlowLeft 7s ease-in-out infinite'
        }}
      />
      <div 
        className="absolute w-[400px] h-[400px] pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, var(--color-c1-dim) 0%, transparent 60%)',
          top: '50%',
          left: '70%',
          transform: 'translate(-50%, -50%)',
          animation: 'pulseGlowRight 9s ease-in-out infinite'
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-[800px]">
        
        {/* Label */}
        <div className="reveal-cta text-[11px] tracking-[4px] text-c2-light uppercase mb-8">
          Initiate Deployment
        </div>

        {/* Big headline */}
        <h2 className="reveal-cta font-display text-[clamp(44px,8vw,120px)] leading-[0.9] text-text mb-8">
          Build The <br />
          <span 
            className="text-transparent" 
            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}
          >
            Autonomous
          </span> <br />
          Future
        </h2>

        {/* Subtext */}
        <p className="reveal-cta text-[15px] text-muted max-w-[460px] leading-[1.7] mb-12">
          Ready to transform your industrial footprint? Connect with our engineering core to discuss architecture, pilot programs, or full-scale deployment systems.
        </p>

        {/* Buttons */}
        <div className="reveal-cta flex items-center gap-6 flex-wrap justify-center">
          <Link 
            href="mailto:contact@sparshtec.com" 
            className="group relative overflow-hidden bg-c1 text-[#080C0F] px-10 py-4 text-[13px] uppercase tracking-[2px] font-bold hover-target"
          >
            <span className="relative z-10">Start Dialogue</span>
            <div className="absolute inset-0 bg-c2-light w-0 group-hover:w-full transition-all duration-300 ease-out origin-left z-0" />
          </Link>

          <Link 
            href="#expertise" 
            className="group flex flex-row items-center justify-center gap-[10px] text-text border border-border px-10 py-4 text-[13px] tracking-[1px] hover:border-text transition-colors hover-target"
          >
            Read Docs
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulseGlowLeft {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        }
        @keyframes pulseGlowRight {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
