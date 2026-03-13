import { useEffect, useState } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { OBAWidget } from "@/components/OBAWidget";
import { 
  Phone, User, Accessibility, BedDouble, ShieldCheck, 
  Clock, HeartHandshake, Headphones, MapPin, CheckCircle2, 
  Package, ArrowRight, ExternalLink, Mail
} from "lucide-react";
import { useCreateBooking } from "@workspace/api-client-react";
import { AddressAutocomplete } from "@/components/AddressAutocomplete";

export default function Home() {
  useEffect(() => {
    document.title = 'Home | Seattle Mobility Solutions';
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    serviceType: "wheelchair" as "wheelchair" | "gurney" | "ambulatory" | "equipment",
    pickupDate: "",
    pickupTime: "",
    pickupAddress: "",
    dropoffAddress: "",
    specialRequirements: ""
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, roundTrip: false })
      });
      setBookingSuccess(true);
      setFormData({
        firstName: "", lastName: "", phone: "", email: "",
        serviceType: "wheelchair", pickupDate: "", pickupTime: "",
        pickupAddress: "", dropoffAddress: "", specialRequirements: ""
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-[72px]">
      <Nav />
      <SEO 
        title="Professional NEMT Transportation" 
        description="Reliable transport when it matters most. Professional NEMT serving Puget Sound since 2017."
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-light via-[#f0faf8] to-off py-20 lg:py-28 min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 51px, var(--color-teal) 51px, var(--color-teal) 52px), repeating-linear-gradient(90deg, transparent, transparent 51px, var(--color-teal) 51px, var(--color-teal) 52px)" }} />
        <div className="absolute top-10 left-10 w-96 h-96 bg-teal rounded-full mix-blend-multiply filter blur-[120px] opacity-30" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy rounded-full mix-blend-multiply filter blur-[120px] opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-brand-border shadow-sm mb-6" style={{ animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.1s', opacity: 0 }}>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-[pulse-dot_2s_ease-in-out_infinite]" />
                <span className="text-sm font-bold text-navy">Professional NEMT · Puget Sound · Since 2017</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-navy leading-[1.1] mb-6 tracking-tight">
                <span style={{ display: 'block', animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.2s', opacity: 0 }}>Reliable transport,</span>
                <span style={{ display: 'block', animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.3s', opacity: 0 }}>when it matters</span>
                <span className="text-teal" style={{ display: 'block', animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.4s', opacity: 0 }}>most.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-brand-text font-medium mb-10 max-w-2xl leading-relaxed" style={{ animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.5s', opacity: 0 }}>
                Seattle Mobility Solutions provides professional, door-to-door medical transportation for wheelchair users, ambulatory patients, and stretcher transport — 24 hours a day, 7 days a week.{" "}
                <span className="opacity-60">Can't book with us today? We'll still help you find a way.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4" style={{ animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.6s', opacity: 0 }}>
                <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary text-lg px-8 py-4">
                  Book a Ride &rarr;
                </a>
                <a href="tel:4255985404" className="btn-secondary text-lg px-8 py-4 !border-navy !text-navy hover:!bg-navy hover:!text-white">
                  Call (425) 598-5404
                </a>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5 relative" style={{ animation: 'fadeUp 0.8s ease forwards', animationDelay: '0.4s', opacity: 0 }}>
              <p className="text-text-light text-xs font-bold uppercase tracking-widest mb-4">What we provide</p>
              
              <div className="space-y-4">
                {[
                  { icon: Accessibility, title: "Wheelchair Transport", desc: "Power & manual chair — door to door" },
                  { icon: BedDouble, title: "Stretcher / Gurney (NEAS)", desc: "Non-emergency ambulance service" },
                  { icon: User, title: "Ambulatory Transport", desc: "Assisted rides to medical appointments" }
                ].map((s, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 shadow-lg shadow-ink/5 border-l-4 border-l-teal border-y border-r border-brand-border flex items-center justify-between group hover:-translate-y-1 transition-all duration-200">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-mist text-teal flex items-center justify-center">
                        <s.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy">{s.title}</h4>
                        <p className="text-sm text-text-light font-medium">{s.desc}</p>
                      </div>
                    </div>
                    <Link href="/?section=contact" className="text-teal font-bold text-sm bg-teal-light px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      Book Now &rarr;
                    </Link>
                  </div>
                ))}
                
                <a href="#transit" className="block bg-white/50 border-2 border-dashed border-border-mid rounded-xl p-5 text-center hover:bg-mist hover:border-text-light transition-colors duration-200">
                  <h4 className="font-bold text-navy mb-1">Can't afford a ride?</h4>
                  <p className="text-sm text-text-light font-medium">See free transit & paratransit options &rarr;</p>
                </a>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <div className="bg-teal py-4 overflow-hidden relative border-y-2 border-teal-dark flex">
        <div className="flex whitespace-nowrap animate-marquee w-[200%]">
          {[1, 2].map((n) => (
            <div key={n} className="flex items-center justify-around w-1/2">
              {['NEMT Rides', 'Wheelchair Accessible', '24/7 Availability', 'CPR-Certified Drivers', 'Equipment Rentals', 'Serving Puget Sound', 'Insured & Licensed', 'Door-to-Door Service'].map((item, i) => (
                <div key={`${n}-${i}`} className="flex items-center">
                  <span className="text-white font-bold text-lg px-8">{item}</span>
                  <span className="w-2 h-2 rounded-full bg-teal-dark opacity-50" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Services Section */}
      <section id="offer" className="py-24 bg-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-teal-light text-teal-dark font-bold text-sm mb-4 border border-teal/20">
                Our Services
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
                Professional transport,<br/> built around <em className="font-serif italic text-teal">you</em>
              </h2>
              <p className="text-lg text-brand-text font-medium max-w-2xl mx-auto">
                Every ride is handled by CPR-certified, background-checked drivers who prioritize your safety and dignity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr_1fr] gap-6">
              
              <div className="bg-navy text-white p-8 md:p-10 rounded-2xl shadow-xl flex flex-col justify-between">
                <div>
                  <p className="text-teal font-bold text-sm tracking-widest uppercase mb-2">Professional NEMT · Est. 2017</p>
                  <h3 className="text-3xl font-display font-bold text-white mb-4">Seattle Mobility Solutions</h3>
                  <p className="text-white/70 font-medium mb-8 leading-relaxed">
                    We offer a comprehensive fleet of specialized vehicles to accommodate any mobility requirement, ensuring you arrive safely and on time.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    {[
                      "Wheelchair & Power Chair Transport",
                      "Stretcher / Gurney (NEAS)",
                      "Ambulatory Transport",
                      "Medical Equipment Rentals (Free Delivery)"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-6 h-6 text-teal shrink-0" />
                        <span className="font-bold">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary w-full py-4 text-lg justify-center mt-auto">
                  Book a Ride &rarr;
                </a>
              </div>

              <div className="grid grid-rows-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border hover:-translate-y-1 transition-transform group flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-[#eef5ff] text-[#3b82f6] rounded-xl flex items-center justify-center mb-4">
                      <Accessibility className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-navy text-xl mb-2">Wheelchair Rides</h4>
                    <p className="text-text-light font-medium text-sm mb-4">Hydraulic lifts and 4-point securement for safe travel.</p>
                  </div>
                  <a href="#contact" className="text-teal font-bold text-sm inline-flex items-center group-hover:text-teal-dark">
                    Book now <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border hover:-translate-y-1 transition-transform group flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-[#fff1e6] text-[#f97316] rounded-xl flex items-center justify-center mb-4">
                      <User className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-navy text-xl mb-2">Ambulatory Transport</h4>
                    <p className="text-text-light font-medium text-sm mb-4">Door-to-door assistance for those who can walk with help.</p>
                  </div>
                  <a href="#contact" className="text-teal font-bold text-sm inline-flex items-center group-hover:text-teal-dark">
                    Book now <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>

              <div className="grid grid-rows-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border hover:-translate-y-1 transition-transform group flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-[#e6fcf5] text-[#22c55e] rounded-xl flex items-center justify-center mb-4">
                      <BedDouble className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-navy text-xl mb-2">Stretcher / NEAS</h4>
                    <p className="text-text-light font-medium text-sm mb-4">Comfortable bed-bound transport with trained staff.</p>
                  </div>
                  <a href="#contact" className="text-teal font-bold text-sm inline-flex items-center group-hover:text-teal-dark">
                    Book now <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border hover:-translate-y-1 transition-transform group flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-[#f3e8ff] text-[#a855f7] rounded-xl flex items-center justify-center mb-4">
                      <Package className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-navy text-xl mb-2">Equipment Rentals</h4>
                    <p className="text-text-light font-medium text-sm mb-4">High-quality mobility aids delivered to your door.</p>
                  </div>
                  <a href="#contact" className="text-teal font-bold text-sm inline-flex items-center group-hover:text-teal-dark">
                    Book now <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>

            </div>

            <div id="resources" className="mt-8 bg-mist p-6 rounded-2xl border border-border-mid flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-brand-text font-medium text-center md:text-left">
                Not everyone can afford private transport — and we think that's worth fixing. That's why we point every visitor toward free and low-cost options in King and Pierce counties, no booking required.
              </p>
              <a href="#transit" className="shrink-0 px-4 py-2 rounded-xl border-2 border-brand-border text-navy font-bold hover:bg-white transition-colors text-sm bg-transparent">
                View free resources &rarr;
              </a>
            </div>

          </RevealWrapper>
        </div>
      </section>

      {/* 4. OBA Transit Finder */}
      <section id="transit" className="py-14 bg-mist border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-white border border-brand-border text-text-light font-bold text-xs uppercase tracking-wider rounded-full mb-4">
                  Free Resource · King & Pierce County
                </span>
                <h3 className="text-3xl font-display font-bold text-navy mb-4">Live Bus Arrivals Near You</h3>
                <p className="text-brand-text font-medium text-lg mb-6 leading-relaxed">
                  Public transit is an excellent, cost-effective way to travel if you don't require specialized medical transport. Use our widget to find real-time bus arrivals near your location.
                </p>
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-bold text-sm border border-blue-100">
                  <MapPin className="w-4 h-4" /> Covers King County & Pierce County only.
                </div>
              </div>
              
              <div>
                <OBAWidget />
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 5. Free Programs */}
      <section id="paratransit" className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="mb-10">
              <h3 className="text-2xl font-display font-bold text-navy mb-2">Can't afford a ride? You still deserve to get there.</h3>
              <p className="text-text-light font-medium">These public programs exist to make sure nobody gets left behind. We link you directly — no strings attached.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: "King County Metro Access", sub: "ADA paratransit · Free · Door-to-door", link: "https://kingcounty.gov/en/dept/metro/rider-tools/programs-and-services/access-transportation-services" },
                { name: "Pierce Transit SHUTTLE", sub: "ADA paratransit · Free · Pierce County", link: "https://www.piercetransit.org/shuttle/" },
                { name: "ORCA Reduced Fare Card", sub: "50% off · Disabled & Medicare riders", link: "https://www.myorca.com/reduced-fare" },
                { name: "Live Bus Arrivals (OBA)", sub: "Real-time stops · King & Pierce County", link: "#transit", internal: true }
              ].map((prog, i) => (
                <a 
                  key={i} 
                  href={prog.link}
                  target={prog.internal ? undefined : "_blank"}
                  rel={prog.internal ? undefined : "noopener noreferrer"}
                  className="flex items-center justify-between p-4 rounded-xl border border-brand-border bg-off hover:bg-white hover:border-teal hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white border border-brand-border rounded-lg flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                      {prog.internal ? <Clock className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-navy">{prog.name}</h4>
                      <p className="text-sm text-text-light">{prog.sub}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-text-light group-hover:text-teal group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section id="why" className="py-24 bg-off border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <span className="text-teal font-bold text-sm tracking-widest uppercase mb-2 block">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
                The standard of care <br/> you deserve
              </h2>
              <p className="text-lg text-brand-text font-medium max-w-2xl mx-auto">
                We show up for our riders — and for our community. That means doing the job right, and making sure everyone has somewhere to turn.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: ShieldCheck, color: "text-teal", title: "Safety First", desc: "CPR-certified, background-checked, fully insured" },
                { icon: Clock, color: "text-navy", title: "Always On Time", desc: "Medical appointments can't wait" },
                { icon: HeartHandshake, color: "text-orange-500", title: "Genuine Compassion", desc: "Dignity and respect" },
                { icon: Headphones, color: "text-purple-500", title: "24/7 Available", desc: "Always here for you" }
              ].map((reason, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-brand-border text-center hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-lg">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-mist flex items-center justify-center mb-6 ${reason.color}`}>
                    <reason.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{reason.title}</h3>
                  <p className="text-text-light font-medium">{reason.desc}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section id="testi" className="py-24 bg-off">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="flex flex-col items-center mb-16">
              <div className="bg-teal text-white px-4 py-1.5 rounded-full font-bold text-sm mb-6 inline-flex items-center gap-1 shadow-sm">
                4.9★ · 100+ Reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-navy text-center">What our riders say</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { author: "Jennifer M.", role: "Family Caregiver · Seattle", quote: "Professional, punctual, and genuinely kind. They treated my mother with so much dignity. We won't use anyone else for her medical transport." },
                { author: "Robert K.", role: "Patient · Federal Way", quote: "The driver was already waiting when we came out of the hospital. No stress, no waiting. That kind of reliability is everything when you're recovering." },
                { author: "Dorothy S.", role: "Patient · Renton", quote: "When the bus couldn't accommodate my gurney, Seattle Mobility stepped in without hesitation. Professional, kind, and always on time." }
              ].map((t, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-md border border-brand-border">
                  <div className="flex text-yellow-400 mb-6">
                    {[1,2,3,4,5].map(star => <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                  </div>
                  <blockquote className="font-serif italic text-lg text-navy mb-8 leading-relaxed">
                    "{t.quote}"
                  </blockquote>
                  <div>
                    <p className="font-bold text-navy">{t.author}</p>
                    <p className="text-sm text-text-light font-medium">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 7b. Our Promise */}
      <section className="py-24 lg:py-28 bg-[#e6faf7]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <span className="text-teal font-bold text-sm tracking-widest uppercase mb-6 block">Our Promise</span>
            <blockquote className="font-serif italic text-navy leading-relaxed mb-8" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
              "We built this site so that anyone — regardless of income, insurance, or ability to pay — can find transportation. If that means booking one of our rides, wonderful. If it means a Metro Access application or an OBA bus stop, that's wonderful too. You getting where you need to go is the whole point."
            </blockquote>
            <p className="text-sm text-text-light font-medium mb-8">
              — Francis & Sara Mwangi, Founders · Seattle Mobility Solutions · Est. 2017
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 bg-teal text-white font-bold px-6 py-3 rounded-full hover:bg-teal-dark transition-colors text-sm">
              Book a Ride with Us
            </a>
          </RevealWrapper>
        </div>
      </section>

      {/* 8. Contact / Booking */}
      <section id="contact" className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "32px 32px" }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealWrapper>
            <div className="grid lg:grid-cols-2 gap-16">
              
              <div>
                <p className="text-teal font-bold uppercase tracking-widest text-sm mb-4">Book Our NEMT Service</p>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                  Book with us — <br/> or just ask for help.
                </h2>
                <p className="text-white/60 text-lg font-medium mb-12 max-w-md">
                  If our service is the right fit, we'd love to take care of you. If it's not, we'll help you find what is. Either way, you're not on your own.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:bg-white/15 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm font-medium">Call Dispatch</p>
                      <p className="text-white font-bold text-xl">(425) 598-5404</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:bg-white/15 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm font-medium">Email Us</p>
                      <p className="text-white font-bold text-lg">info@mobilityseattle.com</p>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl flex items-center gap-4 border border-white/5 hover:bg-white/15 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm font-medium">Location</p>
                      <p className="text-white font-bold">Federal Way, WA · Serving all Puget Sound</p>
                    </div>
                  </div>
                </div>

                <div className="inline-flex bg-teal text-white font-bold px-4 py-2 rounded-full text-sm">
                  Open 24 Hours · 7 Days a Week
                </div>
              </div>

              <div>
                <div className="bg-white rounded-3xl p-8 shadow-2xl">
                  <h3 className="text-2xl font-bold text-navy mb-6">Request a Ride Online</h3>
                  
                  {bookingSuccess ? (
                    <div className="bg-teal-light text-teal-dark p-8 rounded-2xl border border-teal/20 text-center py-16">
                      <CheckCircle2 className="w-16 h-16 text-teal mx-auto mb-4" />
                      <p className="font-bold text-xl mb-2">Request Received!</p>
                      <p className="text-teal-dark/80">We'll call you shortly to confirm details.</p>
                      <button onClick={() => setBookingSuccess(false)} className="mt-8 text-teal font-bold hover:underline">Submit another request</button>
                    </div>
                  ) : (
                    <form onSubmit={handleBooking} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="input-label">First Name</label>
                          <input required type="text" className="input-field" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">Last Name</label>
                          <input required type="text" className="input-field" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="input-label">Phone</label>
                          <input required type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">Email</label>
                          <input required type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                        </div>
                      </div>

                      <div>
                        <label className="input-label">Service Type</label>
                        <select className="input-field" value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value as any})}>
                          <option value="ambulatory">Ambulatory Transport</option>
                          <option value="wheelchair">Wheelchair Transport</option>
                          <option value="gurney">Stretcher / Gurney</option>
                          <option value="equipment">Equipment Rental</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="input-label">Date</label>
                          <input required type="date" className="input-field" value={formData.pickupDate} onChange={e => setFormData({...formData, pickupDate: e.target.value})} />
                        </div>
                        <div>
                          <label className="input-label">Time</label>
                          <input required type="time" className="input-field" value={formData.pickupTime} onChange={e => setFormData({...formData, pickupTime: e.target.value})} />
                        </div>
                      </div>

                      <div>
                        <label className="input-label">Pickup Address</label>
                        <AddressAutocomplete
                          required
                          className="input-field"
                          value={formData.pickupAddress}
                          onChange={v => setFormData({...formData, pickupAddress: v})}
                          placeholder="Start typing a pickup address…"
                        />
                      </div>

                      <div>
                        <label className="input-label">Destination Address</label>
                        <AddressAutocomplete
                          required
                          className="input-field"
                          value={formData.dropoffAddress}
                          onChange={v => setFormData({...formData, dropoffAddress: v})}
                          placeholder="Clinic, hospital, or full address…"
                        />
                      </div>

                      <div>
                        <label className="input-label">Special Notes (Optional)</label>
                        <textarea rows={3} className="input-field resize-none" value={formData.specialRequirements} onChange={e => setFormData({...formData, specialRequirements: e.target.value})}></textarea>
                      </div>

                      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-lg mt-4 bg-navy hover:bg-navy-mid shadow-navy/20 hover:shadow-navy/30">
                        {isSubmitting ? "Submitting..." : "Request Ride & Get a Quote →"}
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </RevealWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
}
