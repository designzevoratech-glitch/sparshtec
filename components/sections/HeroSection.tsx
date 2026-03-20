"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import dynamic from "next/dynamic";

// Lazy load Three.js canvas so it doesn't block LCP
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Intersection observer to only render 3D when in viewport could go here

    const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.8 } });

    tl.fromTo(badgeRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.2)
      .fromTo(h1Ref.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.4)
      .fromTo(subRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.6)
      .fromTo(ctaRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.8);
      
    return () => { tl.kill(); };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100vh] overflow-hidden bg-bg"
    >
      {/* Background Layer: Animated CSS grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(var(--border-c2) 1px, transparent 1px), linear-gradient(90deg, var(--border-c2) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          animation: 'gridMove 20s linear infinite'
        }}
      />

      {/* Radial glow orb */}
      <div 
        className="absolute -top-[200px] -right-[200px] w-[800px] h-[800px] rounded-full blur-[100px] pointer-events-none opacity-70"
        style={{
          background: 'radial-gradient(circle, var(--color-c2-dim) 0%, transparent 70%)',
          animation: 'pulseGlow 6s ease-in-out infinite'
        }}
      />

      {/* THREE.JS CANVAS */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-0 md:opacity-100 transition-opacity duration-1000 delay-500">
        {isMounted && <HeroCanvas />}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full md:w-1/2 px-6 md:px-12 pb-[80px] z-10 flex flex-col items-start">
        
        {/* Badge */}
        <div ref={badgeRef} className="opacity-0 mb-6 flex items-center gap-2 border border-border-c2 bg-c2-dim px-4 py-2 rounded-full">
          <div className="w-[6px] h-[6px] rounded-full bg-c2 animate-pulse" style={{ animationDuration: '2s' }} />
          <span className="text-[11px] text-c2-light tracking-[2.5px] uppercase font-mono">
            EST. 2018 | AUTOMATION PIONEERS
          </span>
        </div>

        {/* H1 */}
        <h1 ref={h1Ref} className="opacity-0 font-display text-[clamp(48px,9vw,120px)] leading-[0.92] tracking-tight text-text mb-8">
          Intelligent <br/>
          <span className="text-transparent" style={{ WebkitTextStroke: '1px var(--color-c1)' }}>Systems</span> <br/>
          Engineered
        </h1>

        {/* Subtitle */}
        <p ref={subRef} className="opacity-0 text-[15px] text-muted max-w-[420px] leading-[1.7] mb-10">
          SPARSHTec delivers premium industrial automation solutions, 
          merging cutting-edge hardware with intelligent software to 
          redefine operational efficiency.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="opacity-0 flex items-center gap-5">
          <Link 
            href="#products" 
            className="group relative overflow-hidden bg-c1 text-[#080C0F] px-8 py-4 text-[12px] uppercase tracking-[2px] font-bold hover-target"
          >
            <span className="relative z-10">Explore Solutions</span>
            <div className="absolute inset-0 bg-c2-light w-0 group-hover:w-full transition-all duration-300 ease-out origin-left z-0" />
          </Link>

          <Link 
            href="#mission" 
            className="group flex items-center text-text text-[13px] tracking-[1px] hover:text-c1 transition-colors hover-target"
          >
            Our Mission 
            <span className="ml-[10px] group-hover:ml-[16px] transition-all duration-300">→</span>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pb-6 opacity-60">
        <span className="text-[10px] uppercase tracking-[2px] text-muted [writing-mode:vertical-rl] rotate-180">Scroll</span>
        <div className="w-[1px] h-[48px] bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-c1 animate-[scrollLine_2s_ease-in-out_infinite]" />
        </div>
      </div>

      <style jsx global>{`
        @keyframes gridMove {
          0% { background-position: 0px 0px; }
          100% { background-position: -80px 0px; }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
