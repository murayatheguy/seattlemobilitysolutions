import { Link } from "wouter";
import { FaFacebook, FaXTwitter, FaPhone } from "react-icons/fa6";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Logo dark={true} />
            </Link>
            <p className="text-white/80 font-medium leading-relaxed">
              Seattle Mobility Solutions provides professional NEMT transportation across the Puget Sound region.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="https://facebook.com/SeattleMobility" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="https://x.com/Seattlemobility" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a href="tel:4255985404" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal hover:text-white transition-colors">
                <FaPhone className="w-4 h-4" />
              </a>
            </div>
            <p className="font-serif italic mt-4 leading-snug">
              <span className="block text-xs text-white/40">Whether you ride with us or not —</span>
              <span className="block text-lg text-teal font-semibold">Access Your World.</span>
            </p>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Wheelchair Transport</Link></li>
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Gurney/Stretcher</Link></li>
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Ambulatory</Link></li>
              <li><Link href="/services" className="text-text-light hover:text-teal transition-colors font-medium">Equipment Rentals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Free Resources</h3>
            <ul className="space-y-4">
              <li><a href="/#transit" className="text-text-light hover:text-teal transition-colors font-medium">Live Bus Finder</a></li>
              <li><a href="https://kingcounty.gov/en/dept/metro/rider-tools/programs-and-services/access-transportation-services" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-teal transition-colors font-medium">Metro Access</a></li>
              <li><a href="https://www.piercetransit.org/shuttle/" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-teal transition-colors font-medium">Pierce SHUTTLE</a></li>
              <li><a href="https://www.myorca.com/reduced-fare" target="_blank" rel="noopener noreferrer" className="text-text-light hover:text-teal transition-colors font-medium">ORCA Reduced Fare</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold text-white mb-6">Contact</h3>
            <ul className="space-y-4 text-text-light font-medium">
              <li><a href="tel:4255985404" className="hover:text-teal transition-colors">(425) 598-5404</a></li>
              <li><a href="mailto:info@mobilityseattle.com" className="hover:text-teal transition-colors">info@mobilityseattle.com</a></li>
              <li>Federal Way, WA</li>
              <li><span className="text-white bg-teal/20 px-3 py-1 rounded-full text-sm font-bold border border-teal/30">Open 24/7</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-light font-medium">
            &copy; 2026 Seattle Mobility Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
