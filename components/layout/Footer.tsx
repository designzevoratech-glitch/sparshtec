import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-bg2 border-t border-border px-8 py-12 md:p-12 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">
        
        {/* Left */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <Image 
            src="/logo.png" 
            alt="SPARSHTec Logo" 
            width={120} 
            height={30} 
            className="h-[30px] w-auto opacity-80 hover:opacity-100 transition-opacity" 
          />
          <div className="h-[1px] w-12 md:w-[1px] md:h-8 bg-border hidden md:block" />
          <div className="text-[12px] text-muted">
            © {new Date().getFullYear()} SPARSHTec AUTOMATION PRIVATE LIMITED.<br className="md:hidden" /> All rights reserved.
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-wrap items-center gap-6 space-x-0 md:space-x-4">
          {['LinkedIn', 'Twitter', 'Privacy Policy', 'Terms of Service'].map((link) => (
            <Link 
              key={link} 
              href="#"
              className="text-[11px] uppercase tracking-[1px] text-muted hover:text-c1 transition-colors hover-target"
            >
              {link}
            </Link>
          ))}
        </div>

      </div>
    </footer>
  );
}
