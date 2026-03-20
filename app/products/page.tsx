"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductScroll from "@/components/sections/ProductScroll";

export default function ProductsPage() {
  return (
    <main className="w-full bg-bg text-text selection:bg-c1 selection:text-[#080C0F] pt-[64px] min-h-screen flex flex-col">
      <Navbar />

      <section className="py-16 px-6 md:px-12 bg-bg2 text-center border-b border-border">
        <div className="text-[11px] text-c1 tracking-[3px] uppercase mb-4 inline-block px-4 py-2 rounded-full border border-c1/20">
          HARDWARE & SYSTEMS
        </div>
        <h1 className="font-display text-[42px] leading-tight text-text">
          Industrial 4.0 Products
        </h1>
      </section>

      {/* The massive 3D scroll section becomes the focus of this page */}
      <ProductScroll />

      <div className="mt-auto">
        <Footer />
      </div>
    </main>
  );
}
