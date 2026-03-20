import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-[64px] z-[100] bg-[#0d1318eb] backdrop-blur-[8px] border-b border-border flex items-center justify-between px-6 md:px-12">
      {/* Logo LEFT */}
      <div className="flex items-center">
        <Link href="/" className="hover-target">
          <Image 
            src="/logo.png" 
            alt="SPARSHTec Logo" 
            width={150} 
            height={38} 
            className="h-[38px] w-auto" 
            priority 
          />
        </Link>
      </div>

      {/* Nav links CENTER */}
      <div className="hidden md:flex items-center gap-8">
        {['About', 'Expertise', 'Products', 'Team'].map((item) => (
          <Link 
            key={item} 
            href={`/${item.toLowerCase()}`}
            className="text-[13px] uppercase tracking-[1.5px] text-muted hover:text-text transition-colors relative group hover-target"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-text transition-all group-hover:w-full duration-300 ease-out"></span>
          </Link>
        ))}
      </div>

      {/* CTA button RIGHT */}
      <Link 
        href="/#contact" 
        className="border border-c1 text-c1 px-6 py-2 text-[12px] uppercase tracking-[2px] hover:bg-c1 hover:text-[#080C0F] transition-all duration-300 hover-target"
      >
        Get in touch
      </Link>
    </nav>
  );
}
