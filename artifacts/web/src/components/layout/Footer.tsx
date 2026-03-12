import { Link } from "wouter";
import { HeartPulse, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                MedRide<span className="text-primary">Transport</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Safe, reliable, and compassionate non-emergency medical transportation services available 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-gray-400 hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/rentals" className="text-gray-400 hover:text-primary transition-colors">Equipment Rentals</Link></li>
              <li><Link href="/quote" className="text-gray-400 hover:text-primary transition-colors">Get a Quote</Link></li>
              <li><Link href="/book" className="text-gray-400 hover:text-primary transition-colors">Book a Ride</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-4">
              <li className="text-gray-400">Wheelchair Transport</li>
              <li className="text-gray-400">Gurney & Stretcher</li>
              <li className="text-gray-400">Ambulatory Care</li>
              <li className="text-gray-400">Hospital Discharges</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-display font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Medical Center Blvd<br/>Suite 400<br/>Healthcare City, HC 90210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(800) 555-RIDE</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>care@medridetransport.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span>24/7 Dispatch Available</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} MedRide Transport. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
