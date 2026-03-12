import { useEffect, useState } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { 
  Phone, User, Accessibility, BedDouble, ArrowRight, ShieldCheck, 
  Clock, HeartHandshake, Headphones, MapPin, CheckCircle2, 
  Calendar, CreditCard, Star, Mail
} from "lucide-react";
import { useCreateBooking } from "@workspace/api-client-react";

export default function Home() {
  useEffect(() => {
    document.title = 'Home | Seattle Mobility Solutions';
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    serviceType: "wheelchair" as "wheelchair" | "gurney" | "ambulatory",
    pickupDate: "",
    pickupTime: "",
    pickupAddress: "",
    dropoffAddress: "",
    specialRequirements: ""
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const bookMutation = useCreateBooking();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    bookMutation.mutate({ data: { ...formData, roundTrip: false } }, {
      onSuccess: () => {
        setBookingSuccess(true);
        setFormData({
          firstName: "", lastName: "", phone: "", email: "",
          serviceType: "wheelchair", pickupDate: "", pickupTime: "",
          pickupAddress: "", dropoffAddress: "", specialRequirements: ""
        });
      }
    });
  };

  return (
    <div>
      <SEO 
        title="Seattle Mobility Solutions" 
        description="Access Your World. Safe, reliable, and compassionate non-emergency medical transportation in Federal Way, WA."
      />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-off-white">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[800px] h-[800px] bg-teal/20 rounded-full blur-[100px] -z-10" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#09b89d 2px, transparent 2px)", backgroundSize: "32px 32px" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-12 lg:py-0">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            <div className="lg:col-span-7 max-w-2xl">
              <RevealWrapper>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky text-teal-dark font-bold text-sm mb-6 border border-brand-border">
                  <ShieldCheck className="w-4 h-4" />
                  NEMT Services in Puget Sound
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-ink leading-[1.1] mb-6 tracking-tight">
                  Moving people with <br className="hidden md:block" />
                  <em>care & heart</em>
                </h1>
                <p className="text-lg md:text-xl text-text-light font-medium mb-10 leading-relaxed">
                  We provide safe, reliable, and compassionate non-emergency medical transportation throughout the Greater Seattle area.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary text-lg px-8 py-4">
                    Book a Ride
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </a>
                  <a href="tel:4255985404" className="btn-secondary text-lg px-8 py-4">
                    <Phone className="w-5 h-5 mr-2" />
                    (425) 598-5404
                  </a>
                </div>

                <div className="flex items-center gap-4 pt-8 border-t border-brand-border">
                  <div className="flex -space-x-3">
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-teal flex items-center justify-center text-white text-xs font-bold">SM</div>
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-orange flex items-center justify-center text-white text-xs font-bold">JD</div>
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-yellow flex items-center justify-center text-ink text-xs font-bold">AL</div>
                  </div>
                  <div>
                    <div className="flex text-yellow mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-sm font-bold text-ink">10,000+ rides · 4.9★ Rating</p>
                  </div>
                </div>
              </RevealWrapper>
            </div>

            <div className="lg:col-span-5 relative">
              <RevealWrapper className="delay-200">
                <div className="glass-card p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8">
                    <Accessibility className="w-32 h-32 text-teal opacity-5 rotate-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-teal-dark mb-6">Quick Booking</h3>
                  
                  <div className="space-y-4 mb-8">
                    {[
                      { icon: User, title: "Ambulatory", desc: "For those who can walk with assistance" },
                      { icon: Accessibility, title: "Wheelchair", desc: "Specialized vans with secure lifts" },
                      { icon: BedDouble, title: "Gurney / Stretcher", desc: "Comfortable bed-bound transport" },
                      { icon: ShieldCheck, title: "Equipment Rentals", desc: "Mobility aids delivered to you" }
                    ].map((s, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-sky border border-transparent hover:border-teal/30 hover:bg-teal-light transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-teal group-hover:scale-110 transition-transform">
                          <s.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-ink">{s.title}</p>
                          <p className="text-xs text-text-light font-medium">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link href="/quote" className="w-full btn-primary bg-teal-dark text-white shadow-xl hover:shadow-teal-dark/30 py-4 text-lg">
                    Get an Instant Quote
                  </Link>
                </div>
              </RevealWrapper>
            </div>
            
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-teal py-4 overflow-hidden relative border-y-4 border-teal-dark">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2].map((n) => (
            <div key={n} className="flex items-center space-x-8 px-4">
              {['Wheelchair Transport', 'Gurney/Stretcher', 'Ambulatory Transport', 'Equipment Rentals', '24/7 Availability', 'CPR-Certified Drivers', 'Free Delivery'].map((item, i) => (
                <span key={`${n}-${i}`} className="text-white font-bold text-lg flex items-center gap-4">
                  <span>{item}</span>
                  <span className="w-2 h-2 rounded-full bg-yellow" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="bg-white border-b border-brand-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-brand-border">
            {[
              { label: "Rides Completed", value: "10,000+" },
              { label: "Customer Rating", value: "4.9★" },
              { label: "Available Support", value: "24/7" },
              { label: "Serving Since", value: "2017" }
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <p className="text-3xl md:text-4xl font-display font-extrabold bg-gradient-to-r from-teal to-teal-dark bg-clip-text text-transparent mb-2">{stat.value}</p>
                <p className="text-sm font-bold text-text-light uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-off-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Services</h2>
                <p className="text-lg text-text-light font-medium">Safe, timely, and supportive transportation tailored to your mobility needs.</p>
              </div>
              <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
                Book Now
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { title: "Ambulatory Transportation", icon: User, desc: "Door-to-door assistance for individuals who can walk but need a steady hand and support.", topColor: "bg-teal", img: "/images/service-ambulatory.png" },
                { title: "Wheelchair Ride Service", icon: Accessibility, desc: "Specially equipped vans with ADA-compliant lifts for safe and comfortable wheelchair travel.", topColor: "bg-yellow", img: "/images/service-wheelchair.png" },
                { title: "Stretcher / Gurney (NEAS)", icon: BedDouble, desc: "Bed-bound transport with medical cots and trained staff to ensure a smooth, secure journey.", topColor: "bg-orange", img: "/images/service-gurney.png" }
              ].map((srv, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-xl shadow-ink/5 border border-brand-border overflow-hidden hover:-translate-y-1.5 transition-transform duration-300 group flex flex-col h-full">
                  <div className={`h-2 w-full ${srv.topColor}`} />
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="w-14 h-14 rounded-xl bg-sky text-teal flex items-center justify-center mb-6">
                      <srv.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
                    <p className="text-text-light font-medium mb-8 flex-grow">{srv.desc}</p>
                    <Link href="/services" className="inline-flex items-center text-teal font-bold hover:text-teal-dark group/link mt-auto">
                      Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-teal-dark to-teal rounded-3xl p-8 md:p-12 text-center shadow-xl">
              <h3 className="text-2xl font-display font-bold text-white mb-8">Serving the Greater Puget Sound Area</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['Seattle', 'Federal Way', 'Tacoma', 'Bellevue', 'Renton', 'Kent', 'Auburn', 'Tukwila', 'SeaTac', 'Burien', 'Des Moines', 'Puyallup', 'Olympia', 'Kirkland'].map((city) => (
                  <span key={city} className="px-4 py-2 rounded-full bg-white/20 text-white font-bold backdrop-blur-sm border border-white/30 text-sm hover:bg-white hover:text-teal transition-colors cursor-default">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* About */}
      <section className="py-24 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <RevealWrapper>
              <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[600px] shadow-2xl">
                <img src={`${import.meta.env.BASE_URL}images/about-team.png`} alt="Team" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="inline-block px-4 py-2 bg-teal text-white font-bold rounded-full text-sm mb-4">
                    Est. 2017 · Federal Way, WA
                  </div>
                  <div className="glass-card p-4 inline-flex items-center gap-4">
                    <div className="w-12 h-12 bg-white text-teal rounded-xl flex items-center justify-center">
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-xl">10,000+</p>
                      <p className="text-white/80 font-medium text-sm">Clients Served Safely</p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper className="delay-200">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Compassionate Care Since 2017</h2>
              <p className="text-xl text-teal font-medium mb-6">
                Founded by Francis and Sara Mwangi, Seattle Mobility Solutions was built on the belief that everyone deserves dignified, reliable access to healthcare.
              </p>
              <p className="text-text-light font-medium text-lg mb-8 leading-relaxed">
                What started as a small local operation in Federal Way has grown into a trusted transportation partner for families and medical facilities across Washington. Our team is CPR-certified, thoroughly trained, and genuinely cares about your comfort and safety.
              </p>
              
              <div className="bg-sky p-6 rounded-2xl mb-8 flex items-center gap-4 border border-brand-border">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-teal-dark flex items-center justify-center text-white font-bold">FM</div>
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-teal flex items-center justify-center text-white font-bold">SM</div>
                </div>
                <div>
                  <p className="font-bold text-ink">Francis & Sara Mwangi</p>
                  <p className="text-sm text-text-light font-medium">Founders, Seattle Mobility Solutions</p>
                </div>
              </div>

              <Link href="/about" className="btn-primary">
                Learn Our Story
              </Link>
            </RevealWrapper>
            
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-sky relative" id="why-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-ink">Why Families Trust Us</h2>
              <p className="text-lg text-text-light font-medium">We hold ourselves to the highest standards of safety and service.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, title: "Safety First", desc: "Rigorous vehicle maintenance and fully certified drivers." },
                { icon: Clock, title: "Always On Time", desc: "We respect your schedule and medical appointments." },
                { icon: HeartHandshake, title: "Compassionate Care", desc: "We treat every passenger like family." },
                { icon: Headphones, title: "24/7 Support", desc: "Our dispatch team is always available to help." }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-lg shadow-ink/5 border border-brand-border hover:shadow-xl transition-all duration-300 text-center group">
                  <div className="w-20 h-20 mx-auto rounded-full bg-teal-light flex items-center justify-center mb-6 group-hover:bg-teal transition-colors duration-300">
                    <feature.icon className="w-10 h-10 text-teal group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-text-light font-medium">{feature.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link href="/why-choose-us" className="text-teal font-bold hover:text-teal-dark inline-flex items-center">
                Read more about our standards <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Rentals */}
      <section className="py-24 bg-white" id="rentals">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Mobility Equipment Rentals</h2>
              <p className="text-lg text-text-light font-medium mb-8">
                Beyond transportation, we provide high-quality medical equipment rentals with free delivery to your home or facility.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {[
                  "Mobility Scooters", "Manual & Power Wheelchairs", 
                  "Walkers & Rollators", "Oxygen Concentrators", 
                  "Hoyer Lifts & Transfer Aids", "Hospital Beds", 
                  "Canes & Crutches", "Bathroom Safety Equipment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-off-white p-3 rounded-xl border border-brand-border">
                    <CheckCircle2 className="w-5 h-5 text-teal shrink-0" />
                    <span className="font-bold text-sm text-ink">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/rentals" className="btn-primary">
                View All Rentals
              </Link>
            </RevealWrapper>

            <RevealWrapper className="delay-200 h-full">
              <div className="h-full min-h-[400px] bg-gradient-to-br from-teal to-teal-dark rounded-3xl relative overflow-hidden shadow-2xl flex items-center justify-center">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 2px, transparent 2px)", backgroundSize: "32px 32px" }} />
                <Accessibility className="w-48 h-48 text-white opacity-20 absolute -right-10 -bottom-10" />
                <div className="relative z-10 text-center p-8">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full text-teal mb-6 shadow-xl shadow-ink/10">
                    <BedDouble className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-white mb-2">Quality Equipment</h3>
                  <p className="text-teal-light font-medium text-lg">Cleaned, sanitized, and ready.</p>
                  
                  <div className="mt-8 inline-block bg-yellow text-ink font-extrabold px-6 py-3 rounded-full shadow-lg transform -rotate-2">
                    ★ FREE Delivery included
                  </div>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-off-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">How It Works</h2>
              <p className="text-lg text-text-light font-medium max-w-2xl mx-auto">Simple, seamless process from booking to destination.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-brand-border border-t-2 border-dashed border-teal/30 z-0"></div>
              
              {[
                { step: 1, title: "Request a Ride", desc: "Book online, call us, or use our instant quote tool." },
                { step: 2, title: "Get Confirmed", desc: "We verify your details and schedule the appropriate vehicle." },
                { step: 3, title: "We Arrive", desc: "Our trained staff arrives on time, ready to assist." },
                { step: 4, title: "Safe Arrival", desc: "We ensure you reach your destination comfortably." }
              ].map((s, i) => (
                <div key={i} className="relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-teal to-teal-dark rounded-full flex items-center justify-center text-3xl font-display font-extrabold text-white mb-6 shadow-xl shadow-teal/20 border-4 border-white">
                    {s.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-text-light font-medium">{s.desc}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-yellow/20 text-yellow-600 px-4 py-2 rounded-full font-bold text-sm mb-6">
                <Star className="w-4 h-4 fill-current" /> 4.9★ · 100+ Reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold">What Our Clients Say</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Eleanor T.", role: "Patient", quote: "Seattle Mobility Solutions is a lifesaver. The drivers are incredibly gentle and patient. I feel completely safe in their wheelchair vans." },
                { name: "David M.", role: "Family Member", quote: "Booking was so easy, and they arrived exactly on time for my father's dialysis appointment. True professionals." },
                { name: "Sarah J.", role: "Facility Coordinator", quote: "We regularly use them for hospital discharges. The equipment is spotless, and communication with dispatch is always flawless." }
              ].map((t, i) => (
                <div key={i} className="bg-sky p-8 rounded-2xl border border-brand-border relative">
                  <div className="flex text-yellow mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                  </div>
                  <blockquote className="font-serif italic text-lg text-ink mb-6">
                    "{t.quote}"
                  </blockquote>
                  <div>
                    <p className="font-bold text-ink">{t.name}</p>
                    <p className="text-sm text-text-light font-medium">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Contact & Booking */}
      <section className="py-24 bg-off-white" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="grid lg:grid-cols-2 gap-16">
              
              <div>
                <div className="inline-block px-4 py-1.5 bg-teal text-white font-bold rounded-full text-sm mb-6 shadow-md">
                  Open 24/7
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to book?</h2>
                <p className="text-lg text-text-light font-medium mb-12">
                  Use the quick form to request a ride, or contact us directly. Our dispatch is available 24/7.
                </p>

                <div className="space-y-6">
                  <a href="tel:4255985404" className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-brand-border hover:border-teal hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <div className="w-14 h-14 rounded-full bg-sky text-teal flex items-center justify-center group-hover:bg-teal group-hover:text-white transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-light font-bold uppercase tracking-wider mb-1">Call Us</p>
                      <p className="text-2xl font-bold text-ink">(425) 598-5404</p>
                    </div>
                  </a>

                  <a href="mailto:info@mobilityseattle.com" className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-brand-border hover:border-teal hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <div className="w-14 h-14 rounded-full bg-sky text-teal flex items-center justify-center group-hover:bg-teal group-hover:text-white transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-light font-bold uppercase tracking-wider mb-1">Email Us</p>
                      <p className="text-xl font-bold text-ink">info@mobilityseattle.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-brand-border hover:border-teal hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <div className="w-14 h-14 rounded-full bg-sky text-teal flex items-center justify-center group-hover:bg-teal group-hover:text-white transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-light font-bold uppercase tracking-wider mb-1">Location</p>
                      <p className="text-lg font-bold text-ink">Federal Way, Washington</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-border">
                <h3 className="text-2xl font-display font-bold mb-6">Quick Ride Request</h3>
                
                {bookingSuccess ? (
                  <div className="bg-teal-light text-teal-dark p-8 rounded-2xl text-center border border-teal/20">
                    <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-teal" />
                    <h4 className="text-2xl font-bold mb-2">Request Received!</h4>
                    <p className="font-medium">Thank you. Our dispatch team will contact you shortly to confirm your booking.</p>
                    <button onClick={() => setBookingSuccess(false)} className="mt-6 btn-secondary bg-white text-teal hover:bg-teal hover:text-white">
                      Book Another Ride
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBooking} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">First Name</label>
                        <input required type="text" className="input-field" value={formData.firstName} onChange={e=>setFormData({...formData, firstName: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Last Name</label>
                        <input required type="text" className="input-field" value={formData.lastName} onChange={e=>setFormData({...formData, lastName: e.target.value})} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">Phone</label>
                        <input required type="tel" className="input-field" value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Email</label>
                        <input required type="email" className="input-field" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                    
                    <div>
                      <label className="input-label">Service Type</label>
                      <select className="input-field bg-white" required value={formData.serviceType} onChange={e=>setFormData({...formData, serviceType: e.target.value as any})}>
                        <option value="wheelchair">Wheelchair Transportation</option>
                        <option value="gurney">Gurney / Stretcher</option>
                        <option value="ambulatory">Ambulatory Assistance</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">Date</label>
                        <input required type="date" className="input-field" value={formData.pickupDate} onChange={e=>setFormData({...formData, pickupDate: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Time</label>
                        <input required type="time" className="input-field" value={formData.pickupTime} onChange={e=>setFormData({...formData, pickupTime: e.target.value})} />
                      </div>
                    </div>

                    <div>
                      <label className="input-label">Pickup Address</label>
                      <input required type="text" className="input-field" placeholder="Full address" value={formData.pickupAddress} onChange={e=>setFormData({...formData, pickupAddress: e.target.value})} />
                    </div>

                    <div>
                      <label className="input-label">Destination Address</label>
                      <input required type="text" className="input-field" placeholder="Clinic name or address" value={formData.dropoffAddress} onChange={e=>setFormData({...formData, dropoffAddress: e.target.value})} />
                    </div>

                    <button type="submit" className="w-full btn-primary py-4 text-lg mt-4" disabled={bookMutation.isPending}>
                      {bookMutation.isPending ? "Submitting..." : "Submit Request"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

    </div>
  );
}
