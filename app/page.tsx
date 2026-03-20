"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import VisionScroll from "@/components/sections/VisionScroll";
import VerticalsBento from "@/components/sections/VerticalsBento";
import MachineryScroll from "@/components/sections/MachineryScroll";
import ClientMarquee from "@/components/sections/ClientMarquee";
import StatsStrip from "@/components/sections/StatsStrip";
import TeamTeaser from "@/components/sections/TeamTeaser";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  useEffect(() => {
    // Register ScrollTrigger globally for the app
    gsap.registerPlugin(ScrollTrigger);

    // Global reveal animations
    gsap.utils.toArray('.reveal').forEach((el: any) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: { 
            trigger: el, 
            start: 'top 85%' 
          }
        }
      );
    });

    // Staggered children reveal
    gsap.utils.toArray('.stagger-parent').forEach((el: any) => {
      gsap.fromTo(el.children,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          stagger: 0.1, 
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { 
            trigger: el, 
            start: 'top 80%' 
          }
        }
      );
    });
    
    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <main className="w-full bg-bg text-text selection:bg-c1 selection:text-[#080C0F] overflow-x-hidden">
      <Navbar />
      
      {/* 1. Advanced Hero */}
      <HeroSection />

      {/* 2. Text Reveal Vision Statement */}
      <div className="reveal">
        <VisionScroll />
      </div>

      {/* 3. Core Verticals Bento Grid */}
      <div className="reveal">
        <VerticalsBento />
      </div>

      {/* 4. Infrastructure GSAP Horizontal Scroll */}
      <div className="mt-24">
        <MachineryScroll />
      </div>

      {/* 5. Endless Client Marquee */}
      <div>
        <ClientMarquee />
      </div>

      {/* 6. Updated Stats */}
      <div className="reveal my-24 border-y border-border">
        <StatsStrip />
      </div>

      {/* 7. Team Teaser */}
      <div className="reveal">
        <TeamTeaser />
      </div>

      {/* 8. Glowing Contact Orbs & Footer */}
      <CTASection />
      <Footer />
    </main>
  );
}

