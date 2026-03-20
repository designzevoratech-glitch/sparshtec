"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function VerticalsBento() {
  return (
    <section className="w-full bg-bg py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-[11px] uppercase tracking-[3px] text-c1 mb-12 border border-c1/20 px-4 py-2 inline-block rounded-full">
          Core Verticals
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          
          {/* Box 1: Aerospace (Large - Spans 2 cols, 2 rows) */}
          <div className="group relative col-span-1 md:col-span-2 row-span-2 bg-bg2 border border-border p-8 md:p-12 overflow-hidden hover:border-c1/50 transition-colors duration-500">
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIwIDBoMjB2MjBIMjB6IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtb3BhY2l0eT0iLjEiLz48L3N2Zz4=')] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_100%)]" />
            
            <div className="absolute top-12 right-12 w-32 h-32 border border-c2/30 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none" />
            <div className="absolute top-16 right-16 w-24 h-24 border border-c2/30 rounded-full animate-[spin_15s_linear_infinite_reverse] pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col justify-end">
              <h3 className="font-display text-[32px] md:text-[48px] text-text mb-4">Aerospace Engineering</h3>
              <p className="text-[14px] text-muted max-w-[400px] mb-8">
                FAR/CS-25 compliant lightweight structural architecture, NASTRAN analysis, and CFRP composite development for advanced UAVs.
              </p>
              <Link href="/expertise" className="flex items-center text-[12px] uppercase tracking-wider text-c1 hover:text-text transition-colors w-fit group-hover:translate-x-2 duration-300">
                Explore Aerospace <ArrowRight size={14} className="ml-2" />
              </Link>
            </div>
          </div>

          {/* Box 2: FPGA Control (Medium - 1 col, 1 row) */}
          <div className="group relative bg-[#1B3F6F15] border border-border p-8 overflow-hidden hover:border-c2/50 transition-colors duration-500">
             <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-bg border border-c2/30 flex items-center justify-center">
                <div className="w-6 h-6 bg-c2 animate-pulse" />
              </div>
              <div>
                <h3 className="font-display text-[22px] text-text mb-2">FPGA Control</h3>
                <p className="text-[13px] text-muted">Ultra-low power intelligent nodes and edge compute systems.</p>
              </div>
             </div>
          </div>

          {/* Box 3: Precision Manufacturing (Medium - 1 col, 1 row) */}
          <div className="group relative bg-bg2 border border-border p-8 overflow-hidden hover:border-c1/50 transition-colors duration-500">
             <div className="absolute -bottom-8 -right-8 text-[120px] font-display text-[#ffffff05] pointer-events-none">SPM</div>
             <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="text-c1 font-display text-[32px]">0.002<span className="text-[16px] text-muted">μ</span></div>
              <div>
                <h3 className="font-display text-[22px] text-text mb-2">Precision Mech</h3>
                <p className="text-[13px] text-muted">Special purpose machines and mass cooling engineering.</p>
              </div>
             </div>
          </div>

          {/* Box 4: Industry 4.0 (Wide - 3 cols, 1 row) */}
          <div className="group relative col-span-1 md:col-span-3 bg-bg2 border border-border p-8 md:p-12 overflow-hidden hover:border-c2/50 transition-colors duration-500 flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="max-w-[500px]">
              <h3 className="font-display text-[28px] text-text mb-4">Industry 4.0 & Mesh IoT</h3>
              <p className="text-[14px] text-muted">
                Transform standard production lines into aware, adaptive, and highly efficient autonomous systems via self-healing mesh networking.
              </p>
            </div>
            <Link href="/products" className="mt-8 md:mt-0 px-8 py-4 bg-transparent border border-c2 text-c2 text-[12px] uppercase tracking-wider hover:bg-c2 hover:text-[#080C0F] transition-all hover-target">
              View Hardware
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
