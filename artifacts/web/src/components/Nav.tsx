import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { FaWheelchair } from "react-icons/fa";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NAV_LINKS = [
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Rentals", path: "/rentals" },
  { name: "Why Us", path: "/why-choose-us" },
  { name: "Contact", path: "/contact" },
];

export function Nav() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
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
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-brand-border"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-teal text-white flex items-center justify-center shadow-lg shadow-teal/20 group-hover:scale-105 transition-transform">
              <FaWheelchair className="w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl text-ink leading-tight">
                Seattle Mobility Solutions
              </span>
              <span className="text-sm text-teal font-serif italic font-semibold leading-tight">
                Access Your World
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-brand-border/50">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "px-4 py-2 rounded-full font-bold text-sm transition-all duration-200",
                  location === link.path
                    ? "bg-teal-light text-teal-dark"
                    : "text-brand-text hover:bg-sky hover:text-teal-dark"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:4255985404" className="flex items-center gap-2 text-sm font-bold text-ink hover:text-teal transition-colors">
              <div className="w-8 h-8 rounded-full bg-sky text-teal flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <span>(425) 598-5404</span>
            </a>
            <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary py-2.5 px-6 text-sm">
              Book a Ride
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-ink"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-brand-border shadow-xl animate-in slide-in-from-top-2">
          <div className="px-4 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "block px-4 py-3 rounded-xl font-bold",
                  location === link.path
                    ? "bg-teal-light text-teal-dark"
                    : "text-ink hover:bg-sky"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-brand-border flex flex-col gap-4">
              <a href="tel:4255985404" className="flex items-center justify-center gap-2 text-ink font-bold py-3 bg-sky rounded-xl">
                <Phone className="w-5 h-5 text-teal" />
                <span>(425) 598-5404</span>
              </a>
              <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center py-4">
                Book a Ride Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
