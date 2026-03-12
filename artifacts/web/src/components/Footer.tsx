import { Link } from "wouter";
import { FaFacebook, FaXTwitter, FaPhone } from "react-icons/fa6";
import { FaWheelchair } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-12 h-12 rounded-xl bg-teal text-white flex items-center justify-center">
                <FaWheelchair className="w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-tight">
                  Seattle Mobility Solutions
                </span>
                <span className="text-teal font-serif italic text-sm font-semibold leading-tight">
                  Access Your World
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-4 pt-4">
              <a href="https://www.facebook.com/SeattleMobility" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="https://x.com/Seattlemobility" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a href="tel:4255985404" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaPhone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Ambulatory Transportation</Link></li>
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Wheelchair Ride Service</Link></li>
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Stretcher / Gurney (NEAS)</Link></li>
              <li><Link href="/rentals" className="text-text-light hover:text-teal transition-colors font-medium">Equipment Rentals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-text-light hover:text-teal transition-colors font-medium">About Us</Link></li>
              <li><Link href="/why-choose-us" className="text-text-light hover:text-teal transition-colors font-medium">Why Choose Us</Link></li>
              <li><Link href="/#how-it-works" className="text-text-light hover:text-teal transition-colors font-medium">How It Works</Link></li>
              <li><Link href="/contact" className="text-text-light hover:text-teal transition-colors font-medium">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Contact</h3>
            <ul className="space-y-4 text-text-light font-medium">
              <li><a href="tel:4255985404" className="hover:text-teal transition-colors">(425) 598-5404</a></li>
              <li><a href="mailto:info@mobilityseattle.com" className="hover:text-teal transition-colors">info@mobilityseattle.com</a></li>
              <li>Federal Way, Washington</li>
              <li>Available 24/7</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-light font-medium">
            &copy; {new Date().getFullYear()} Seattle Mobility Solutions. All rights reserved.
          </p>
          <p className="text-teal font-serif italic font-semibold">
            Access Your World
          </p>
        </div>
      </div>
    </footer>
  );
}
