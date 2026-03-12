import { useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { User, Accessibility, BedDouble, CheckCircle2, ArrowRight, Package } from "lucide-react";

export default function Services() {
  useEffect(() => {
    document.title = 'Services | Seattle Mobility Solutions';
  }, []);

  const services = [
    {
      id: "wheelchair",
      title: "Wheelchair Ride Service",
      subtitle: "Safe, ADA-compliant travel for wheelchair users.",
      icon: Accessibility,
      color: "teal",
      bgClass: "bg-teal/10",
      textClass: "text-teal",
      image: "service-wheelchair.png",
      description: "Our fleet of modern wheelchair-accessible vans features hydraulic lifts and secure tie-down systems. Our drivers are trained to safely assist clients in and out of the vehicle and ensure they are comfortably secured before travel.",
      features: [
        "ADA-compliant hydraulic lifts",
        "4-point wheelchair securement systems",
        "Accommodates bariatric and power chairs",
        "Extra seating for one companion/caregiver",
        "Climate-controlled comfort"
      ]
    },
    {
      id: "ambulatory",
      title: "Ambulatory Transportation",
      subtitle: "For individuals who can walk with minor assistance.",
      icon: User,
      color: "orange",
      bgClass: "bg-orange/10",
      textClass: "text-orange-500",
      image: "service-ambulatory.png",
      description: "Ideal for seniors or patients who can walk but require a steadying arm, use a walker or cane, or just need reliable door-to-door transport to medical appointments without the need for a wheelchair or stretcher.",
      features: [
        "Door-to-door, arm-to-arm support",
        "Assistance with stairs and doors",
        "Storage for walkers, canes, and personal items",
        "Professional, patient, and courteous drivers",
        "Wait-and-return service options available"
      ]
    },
    {
      id: "gurney",
      title: "Stretcher / Gurney (NEAS)",
      subtitle: "Comfortable transport for bed-bound individuals.",
      icon: BedDouble,
      color: "navy",
      bgClass: "bg-navy/10",
      textClass: "text-navy",
      image: "service-gurney.png",
      description: "Designed for clients who must travel lying down due to medical conditions, post-surgery recovery, or severe mobility limitations. We use comfortable, medical-grade stretchers and provide two trained staff members for safe transfers.",
      features: [
        "Medical-grade comfortable cots",
        "Two-person professional team for safe transfers",
        "Bed-to-bed service",
        "Smooth ride suspension",
        "Privacy windows and climate control"
      ]
    }
  ];

  const equipmentRentals = [
    "Mobility Scooters", "Manual Wheelchairs", "Power Wheelchairs",
    "Walkers & Rollators", "Oxygen Concentrators", "Hoyer Lifts",
    "Hospital Beds", "Canes & Crutches", "Bathroom Safety Equipment"
  ];

  return (
    <div className="flex flex-col min-h-screen pt-[72px] bg-off">
      <Nav />
      <SEO title="Services" description="Ambulatory, Wheelchair, and Gurney non-emergency medical transportation services in Seattle." />

      {/* 1. Page Hero */}
      <section className="bg-navy py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-80" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealWrapper>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">Professional NEMT Services</h1>
            <p className="text-xl text-teal-light font-medium max-w-3xl mx-auto mb-10">
              Specialized non-emergency medical transportation tailored to your specific mobility requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary py-4 px-8 text-lg">
                Book a Ride
              </a>
              <a href="tel:4255985404" className="btn-secondary py-4 px-8 text-lg border-transparent text-navy hover:bg-teal hover:text-white">
                Call (425) 598-5404
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 2. Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <RevealWrapper key={service.id}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:[&>div:first-child]:order-last' : ''}`}>
                  
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-mist">
                    <img 
                      src={`${import.meta.env.BASE_URL}images/${service.image}`} 
                      alt={service.title}
                      className="w-full h-full object-cover aspect-[4/3] mix-blend-multiply"
                    />
                    <div className="absolute top-4 left-4 w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-lg">
                      <service.icon className={`w-8 h-8 ${service.textClass}`} />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-navy">{service.title}</h2>
                    <h3 className="text-xl text-teal font-bold mb-6">{service.subtitle}</h3>
                    <p className="text-brand-text font-medium text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border mb-8">
                      <h4 className="font-bold text-navy mb-4 uppercase tracking-wider text-sm">Included with this service:</h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                            <span className="text-ink font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary">
                        Book this Service &rarr;
                      </a>
                    </div>
                  </div>

                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Equipment Rentals */}
      <section className="py-24 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-teal-light text-teal-dark px-4 py-2 rounded-full font-bold text-sm mb-6 border border-teal/20">
                <Package className="w-4 h-4" /> Free Delivery Included
              </div>
              <h2 className="text-4xl font-display font-bold text-navy mb-4">Medical Equipment Rentals</h2>
              <p className="text-lg text-brand-text font-medium max-w-2xl mx-auto">
                High-quality, sanitized equipment delivered directly to your home or facility.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {equipmentRentals.map((item, i) => (
                <div key={i} className="bg-mist p-6 rounded-2xl border border-brand-border flex items-center justify-between group hover:border-teal hover:bg-teal-light transition-colors">
                  <span className="font-bold text-navy group-hover:text-teal-dark transition-colors">{item}</span>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-teal" />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/rentals" className="btn-secondary">View Rental Rates & Details</Link>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 bg-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920')] bg-cover bg-center" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <RevealWrapper>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to book?</h2>
            <p className="text-teal-light font-medium text-lg mb-10">Our dispatch team is ready to help you choose the right service and schedule your ride.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary text-lg px-10 py-4">
                Book Online Now
              </a>
              <a href="tel:4255985404" className="btn-secondary text-lg px-10 py-4 bg-transparent border-white text-white hover:bg-white hover:text-navy">
                Call (425) 598-5404
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
}
