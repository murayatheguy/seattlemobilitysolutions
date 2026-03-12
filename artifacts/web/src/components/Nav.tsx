import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Logo } from "./Logo";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NAV_LINKS = [
  { name: "Services", path: "/services" },
  { name: "Why Us", path: "/#why" },
  { name: "Reviews", path: "/#testi" },
  { name: "Free Resources ↓", path: "/#transit", isMuted: true },
  { name: "Contact", path: "/#contact" },
];

export function Nav() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 h-[72px] px-[60px] flex items-center justify-between",
        isScrolled
          ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          : "bg-white shadow-sm"
      )}
    >
      <div className="flex items-center">
        <Link href="/" className="inline-block">
          <Logo dark={false} />
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.path.startsWith('/') ? link.path : `/${link.path}`}
            onClick={(e) => {
              if (link.path.startsWith('/#')) {
                const id = link.path.substring(2);
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            className={cn(
              "font-bold transition-all duration-200 hover:text-teal",
              link.isMuted ? "text-text-light text-sm" : "text-ink"
            )}
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="hidden md:flex items-center gap-4">
        <a 
          href="tel:4255985404" 
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-bold text-navy border-2 border-navy hover:bg-navy-light transition-colors"
        >
          (425) 598-5404
        </a>
        <a 
          href="https://ridewithokapi.com/book" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-primary"
        >
          Book a Ride
        </a>
      </div>

      <button
        className="md:hidden p-2 text-ink"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 w-full bg-white border-b border-brand-border shadow-xl">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.path.startsWith('/') ? link.path : `/${link.path}`}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.path.startsWith('/#')) {
                    const id = link.path.substring(2);
                    if (window.location.pathname === '/') {
                      e.preventDefault();
                      setTimeout(() => {
                        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }
                }}
                className={cn(
                  "block px-4 py-3 rounded-xl font-bold",
                  link.isMuted ? "text-text-light text-sm" : "text-ink hover:bg-sky"
                )}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-brand-border flex flex-col gap-4">
              <a href="tel:4255985404" className="inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-navy border-2 border-navy">
                (425) 598-5404
              </a>
              <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center py-4">
                Book a Ride
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
