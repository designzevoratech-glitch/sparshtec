"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AnimatedCounter({ 
  value, 
  duration = 1.5 
}: { 
  value: number; 
  duration?: number; 
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    gsap.registerPlugin(ScrollTrigger);
    
    const obj = { val: 0 };
    
    const anim = gsap.to(obj, {
      val: value,
      duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.innerText = Math.floor(obj.val).toString();
        }
      }
    });

    return () => { anim.kill(); };
  }, [value, duration]);

  return <span ref={ref} className="font-display text-[52px] leading-none text-c1">0</span>;
}
