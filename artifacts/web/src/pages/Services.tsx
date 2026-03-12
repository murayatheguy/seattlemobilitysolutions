import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "wheelchair",
      title: "Wheelchair Transportation",
      subtitle: "Safe, ADA-compliant travel for wheelchair users",
      description: "Our fleet of modern wheelchair-accessible vans features hydraulic lifts and secure tie-down systems. Our drivers are trained to safely assist clients in and out of the vehicle and ensure they are comfortably secured before travel.",
      features: [
        "ADA-compliant hydraulic lifts",
        "4-point wheelchair securement",
        "Door-to-door assistance",
        "Accommodates bariatric and power chairs",
        "Extra seating for one companion/caregiver"
      ],
      image: "service-wheelchair.png"
    },
    {
      id: "gurney",
      title: "Gurney / Stretcher Transport",
      subtitle: "Comfortable transport for bed-bound individuals",
      description: "Designed for clients who must travel lying down due to medical conditions, post-surgery recovery, or severe mobility limitations. We use comfortable, medical-grade stretchers and provide two trained staff members for safe transfers.",
      features: [
        "Medical-grade comfortable cots",
        "Two-person team for safe transfers",
        "Bed-to-bed service",
        "Smooth ride suspension",
        "Privacy windows and climate control"
      ],
      image: "service-gurney.png"
    },
    {
      id: "ambulatory",
      title: "Ambulatory Assistance",
      subtitle: "Supportive travel for those who can walk with help",
      description: "Ideal for seniors or patients who can walk but require a steadying arm, use a walker or cane, or just need reliable door-to-door transport to medical appointments without the need for a wheelchair or stretcher.",
      features: [
        "Arm-to-arm support",
        "Assistance with stairs and doors",
        "Storage for walkers and canes",
        "Professional, patient drivers",
        "Wait-and-return service options"
      ],
      image: "service-ambulatory.png"
    }
  ];

  return (
    <PageWrapper>
      <SEO title="Our Services" description="Learn about our wheelchair, gurney, and ambulatory transportation services." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            We provide specialized, non-emergency medical transportation tailored to your unique mobility needs. Every ride prioritizes safety, comfort, and punctuality.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:[&>div:first-child]:order-last' : ''}`}>
              
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                <img 
                  src={`${import.meta.env.BASE_URL}images/${service.image}`} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold mb-2">{service.title}</h2>
                <h3 className="text-xl text-primary font-medium mb-6">{service.subtitle}</h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                      <span className="text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4">
                  <Link href={`/book?service=${service.id}`} className="btn-primary">
                    Book this Service
                  </Link>
                  <Link href={`/quote?service=${service.id}`} className="btn-secondary">
                    Get Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
