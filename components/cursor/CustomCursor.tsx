"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Fixed coordinates for the ring
    const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mousePos = { x: ringPos.x, y: ringPos.y };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;

      // Instantly move the dot
      gsap.set(dot, {
        x: mousePos.x,
        y: mousePos.y,
        xPercent: -50,
        yPercent: -50,
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    // RAF for lerping the ring
    let animationFrameId: number;
    const lerpRing = () => {
      ringPos.x += (mousePos.x - ringPos.x) * 0.18;
      ringPos.y += (mousePos.y - ringPos.y) * 0.18;

      gsap.set(ring, {
        x: ringPos.x,
        y: ringPos.y,
        xPercent: -50,
        yPercent: -50,
      });

      animationFrameId = requestAnimationFrame(lerpRing);
    };
    lerpRing();

    // Hover states for interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, input, textarea, select, [role='button'], .hover-target"
    );

    const onMouseEnter = () => {
      gsap.to(dot, { scale: 2.5, backgroundColor: "var(--c2)", duration: 0.3 });
      gsap.to(ring, { scale: 1.5, borderColor: "var(--c2)", duration: 0.3 });
    };

    const onMouseLeave = () => {
      gsap.to(dot, { scale: 1, backgroundColor: "var(--c1)", duration: 0.3 });
      gsap.to(ring, { scale: 1, borderColor: "rgba(0, 240, 255, 0.4)", duration: 0.3 }); // c2 at 40%
    };

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-[12px] h-[12px] bg-c1 rounded-full pointer-events-none z-[9999]"
      />
      <div
        ref={ringRef}
        id="custom-cursor-ring"
        className="fixed top-0 left-0 w-[36px] h-[36px] rounded-full border border-c2/40 pointer-events-none z-[9998]"
      />
    </>
  );
}
