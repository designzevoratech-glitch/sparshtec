"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ProductCanvas = dynamic(() => import("./ProductCanvas"), { ssr: false });

const steps = [
  {
    eyebrow: "PRODUCT 01 / 04",
    title: "Quantum Controller",
    highlight: "Controller",
    desc: "Advanced logic processing unit for industrial environments. High-frequency monitoring, fault prediction, and seamless SCADA integration with sub-millisecond latency.",
    tags: ["High-frequency", "Sub-ms logic", "IP68 Rated"]
  },
  {
    eyebrow: "PRODUCT 02 / 04",
    title: "Neural Array Grid",
    highlight: "Array",
    desc: "Distributed intelligence nodes that form a self-healing mesh network across your entire production facility. Eliminates single points of failure.",
    tags: ["Self-healing", "Mesh Network", "Distributed"]
  },
  {
    eyebrow: "PRODUCT 03 / 04",
    title: "Kinetic Driver Pro",
    highlight: "Driver",
    desc: "Heavy-duty servo motor control with regenerative braking and predictive thermal modeling to maximize lifecycle and energy efficiency.",
    tags: ["Regenerative", "Thermal Modeling", "75kW Output"]
  },
  {
    eyebrow: "PRODUCT 04 / 04",
    title: "Vision AI Inspector",
    highlight: "Vision",
    desc: "Edge-computed computer vision system for nanometer-scale quality assurance. Integrated deep learning models adapt to new product runs in minutes.",
    tags: ["Edge AI", "Nanometer Precision", "Adaptive Learn"]
  }
];

export default function ProductScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !stickyRef.current || !progressRef.current) return;

    // SCROLL TRIGGER CONFIG
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
        pin: stickyRef.current,
        onUpdate: (self) => {
          // Progress bar height
          gsap.set(progressRef.current, { scaleY: self.progress });
          
          // Determine active step (0 to 3)
          const p = self.progress;
          // Split progress into 4 equal segments
          let newStep = Math.min(3, Math.floor(p * 4));
          // Provide a small buffer to ensure last step hits fully at 100%
          if (p > 0.98) newStep = 3; 

          if (newStep !== currentStep) {
            setCurrentStep(newStep);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [currentStep]);

  // Handle TEXT transitions based on currentStep
  useEffect(() => {
    textRefs.current.forEach((ref, index) => {
      if (!ref) return;
      if (index === currentStep) {
        gsap.to(ref, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto" // Ensures new animations cancel old ones
        });
      } else {
        // Move previous steps up, next steps down to create a directional flow
        const direction = index < currentStep ? -40 : 40;
        gsap.to(ref, {
          opacity: 0,
          y: direction,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    });

    // We can dispatch a custom event to notify the Canvas of the step change
    window.dispatchEvent(new CustomEvent('product-step-change', { detail: currentStep }));

  }, [currentStep]);

  return (
    <section ref={containerRef} id="products" className="relative min-h-[400vh] bg-bg w-full">
      <div 
        ref={stickyRef} 
        className="sticky top-0 h-[100vh] w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden"
      >
        {/* LEFT PANEL: Text Content */}
        <div className="relative h-full flex items-center px-12 md:px-24">
          
          {/* Progress Sidebar */}
          <div className="absolute left-0 top-0 w-[2px] h-full bg-border">
            <div 
              ref={progressRef} 
              className="absolute left-0 top-0 w-full h-full bg-c1 origin-top scale-y-0"
            />
          </div>

          {/* Text Steps Container */}
          <div className="relative w-full h-[300px]">
            {steps.map((step, i) => (
              <div 
                key={i}
                ref={(el) => { textRefs.current[i] = el; }}
                className="absolute inset-0 flex flex-col justify-center opacity-0 translate-y-10"
                style={{ zIndex: currentStep === i ? 10 : 0, pointerEvents: currentStep === i ? 'auto' : 'none' }}
              >
                <div className="text-[11px] text-c2-light tracking-[3px] uppercase mb-4">
                  {step.eyebrow}
                </div>
                <h2 className="font-display text-[clamp(32px,3.5vw,52px)] leading-tight mb-6 text-text">
                  {step.title.split(step.highlight).map((part, index, array) => (
                    <span key={index}>
                      {part}
                      {index < array.length - 1 && <span className="text-c1">{step.highlight}</span>}
                    </span>
                  ))}
                </h2>
                <p className="text-[15px] text-muted leading-[1.75] max-w-[400px] mb-8">
                  {step.desc}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {step.tags.map(tag => (
                    <span key={tag} className="border border-border text-[11px] text-muted uppercase tracking-wider px-3 py-[6px] rounded-full transition-colors hover:border-c1 hover:text-c1">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link href="#contact" className="group flex items-center gap-2 text-text text-[13px] tracking-wider uppercase hover:text-c2 transition-colors hover-target w-fit">
                    Learn more 
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Nav Dots Bottom-Left */}
          <div className="absolute bottom-12 left-12 flex flex-col gap-4">
            {[0, 1, 2, 3].map((i) => (
              <button 
                key={i}
                onClick={() => {
                  if(!containerRef.current) return;
                  // Calculate raw scroll target based on step
                  const containerTop = containerRef.current.getBoundingClientRect().top + window.scrollY;
                  const targetScroll = containerTop + (i * window.innerHeight); // roughly
                  window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                }}
                className={`w-[8px] h-[8px] rounded-full transition-all duration-300 hover-target ${
                  currentStep === i 
                    ? 'bg-c1 shadow-[0_0_8px_var(--color-c1)]' 
                    : 'bg-border hover:bg-muted'
                }`}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT PANEL: 3D Canvas */}
        <div className="relative h-full bg-bg3 border-l border-border hidden md:block">
          
          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-[40px] h-[40px] border-t border-l border-c2/30 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[40px] h-[40px] border-t border-r border-c2/30 pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-[40px] h-[40px] border-b border-l border-c2/30 pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-[40px] h-[40px] border-b border-r border-c2/30 pointer-events-none" />

          {/* Scan line */}
          <div className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-c2 to-transparent opacity-40 mix-blend-screen pointer-events-none animate-[scanline_4s_linear_infinite]" />

          <ProductCanvas />
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes scanline {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
