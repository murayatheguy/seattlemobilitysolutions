import { useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { User, Accessibility, BedDouble, CheckCircle2, ArrowRight } from "lucide-react";

export default function Services() {
  useEffect(() => {
    document.title = 'Services | Seattle Mobility Solutions';
  }, []);

  const services = [
    {
      id: "ambulatory",
      title: "Ambulatory Transportation",
      subtitle: "For individuals who can walk with minor assistance.",
      icon: User,
      color: "teal",
      bgClass: "bg-teal",
      textClass: "text-teal",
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
      id: "wheelchair",
      title: "Wheelchair Ride Service",
      subtitle: "Safe, ADA-compliant travel for wheelchair users.",
      icon: Accessibility,
      color: "yellow",
      bgClass: "bg-yellow",
      textClass: "text-yellow",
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
      id: "gurney",
      title: "Stretcher / Gurney (NEAS)",
      subtitle: "Comfortable transport for bed-bound individuals.",
      icon: BedDouble,
      color: "orange",
      bgClass: "bg-orange",
      textClass: "text-orange-500",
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

  return (
    <div className="bg-off-white min-h-screen">
      <SEO title="Services" description="Ambulatory, Wheelchair, and Gurney non-emergency medical transportation services in Seattle." />

      {/* Page Hero */}
      <section className="bg-teal py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">Our Transportation Services</h1>
          <p className="text-xl text-teal-light font-medium max-w-3xl mx-auto">
            Specialized non-emergency medical transportation tailored to your specific mobility requirements.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <RevealWrapper key={service.id}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:[&>div:first-child]:order-last' : ''}`}>
                  
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-sky">
                    <img 
                      src={`${import.meta.env.BASE_URL}images/${service.image}`} 
                      alt={service.title}
                      className="w-full h-full object-cover aspect-[4/3]"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
                      <service.icon className={`w-7 h-7 ${service.textClass}`} />
                    </div>
                  </div>

                  <div>
                    <div className={`inline-block px-4 py-1.5 rounded-full text-white font-bold text-sm mb-4 ${service.bgClass}`}>
                      {service.title}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-ink">{service.subtitle}</h2>
                    <p className="text-text-light font-medium text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border mb-8">
                      <h4 className="font-bold text-ink mb-4">Included with this service:</h4>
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
                        Book this Service
                      </a>
                      <Link href={`/quote?service=${service.id}`} className="btn-secondary">
                        Get a Quote <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  </div>

                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 bg-white border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <h2 className="text-3xl font-display font-bold mb-10 text-ink">Popular Destinations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Hospitals & ERs', 'Dialysis Centers', 'Physical Therapy', 'Dental Appointments', 'Nursing Homes', 'Adult Day Care', 'Airport Transfers', 'Family Events'].map(dest => (
                <div key={dest} className="bg-sky py-4 px-6 rounded-xl border border-brand-border font-bold text-teal-dark hover:bg-teal hover:text-white transition-colors cursor-default">
                  {dest}
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-center">
        <div className="max-w-4xl mx-auto px-4">
          <RevealWrapper>
            <h2 className="text-4xl font-display font-bold text-white mb-6">Need specialized transport?</h2>
            <p className="text-text-light font-medium text-lg mb-10">Our dispatch team is ready to help you choose the right service and schedule your ride.</p>
            <div className="flex justify-center gap-6">
              <a href="tel:4255985404" className="btn-primary text-lg px-8">Call (425) 598-5404</a>
            </div>
          </RevealWrapper>
        </div>
      </section>

    </div>
  );
}
