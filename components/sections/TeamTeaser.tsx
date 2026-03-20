"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TeamTeaser() {
  const leaders = [
    { name: "Praveen RS", role: "Director" },
    { name: "Dr. P. R. Subramanya", role: "Director" },
    { name: "Harsh Saxena", role: "Director" },
    { name: "AshokKumar GP", role: "Design Head, Electronics" },
  ];

  return (
    <section className="w-full bg-[#040608] py-24 px-6 md:px-12 border-t border-[#ffffff05] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02] select-none">
        <span className="font-display text-[150px] md:text-[250px] font-bold whitespace-nowrap text-text">
          VETERANS
        </span>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
        <div className="max-w-[500px]">
          <h2 className="font-display text-[36px] md:text-[56px] leading-[1] text-text mb-6">
            Decades of <br/><span className="text-muted">deep-tech expertise.</span>
          </h2>
          <p className="text-[15px] text-muted leading-[1.7] mb-8">
            Our core engineering minds hold combined centuries of experience spanning computational complexity theory, semiconductor SoC design, field robotics, and aerospace compliance.
          </p>
          <Link href="/team" className="flex items-center text-[13px] uppercase tracking-wider text-c2 hover:text-text transition-colors w-fit group hover-target">
            Meet the entire team <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-8 w-full md:w-auto">
          {leaders.map((ldr, i) => (
            <div key={i} className="border-l border-c2/20 pl-4 py-1">
              <div className="text-text font-display text-[20px] mb-1">{ldr.name}</div>
              <div className="text-[11px] uppercase tracking-wide text-muted">{ldr.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
