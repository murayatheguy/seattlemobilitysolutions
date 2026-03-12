import { useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { ShieldCheck, Clock, HeartHandshake, Headphones, ArrowRight, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  useEffect(() => {
    document.title = 'Why Choose Us | Seattle Mobility Solutions';
  }, []);

  const reasons = [
    {
      icon: ShieldCheck,
      title: "Uncompromising Safety Standards",
      description: "Safety is woven into everything we do. Our entire fleet undergoes rigorous, scheduled maintenance. All vehicles are equipped with ADA-compliant hydraulic lifts, 4-point securement systems, and comprehensive first-aid kits. We don't cut corners when it comes to your wellbeing.",
      points: ["Daily vehicle inspections", "ADA-compliant equipment", "CPR & First-Aid certified staff"]
    },
    {
      icon: Clock,
      title: "The On-Time Guarantee",
      description: "Medical appointments are time-sensitive. We understand the stress of running late for a doctor's visit or a dialysis treatment. Our advanced dispatch routing software and dedicated drivers ensure that we arrive when we say we will.",
      points: ["Advanced routing software", "Real-time traffic monitoring", "Buffer times built into schedules"]
    },
    {
      icon: HeartHandshake,
      title: "Compassion Driven Care",
      description: "We aren't just a taxi service; we are medical transportation professionals. Our drivers are trained in patient care, safe transfer techniques, and empathetic communication. We treat every rider with the dignity and patience they deserve.",
      points: ["Bed-to-bed service available", "Patience with mobility challenges", "Friendly, respectful drivers"]
    },
    {
      icon: Headphones,
      title: "24/7 Dedicated Support",
      description: "Healthcare needs don't stop at 5 PM, and neither do we. Whether you have a late-night hospital discharge or an early morning appointment, our dispatch and support team is available around the clock.",
      points: ["24/7 Dispatch center", "Emergency transport ready", "Easy online & phone booking"]
    }
  ];

  return (
    <div className="bg-off-white min-h-screen">
      <SEO title="Why Choose Us" description="Discover why Seattle Mobility Solutions is the trusted choice for medical transportation." />

      <section className="py-20 bg-ink relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealWrapper>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6">Why Choose Us?</h1>
            <p className="text-xl text-teal-light font-medium max-w-2xl mx-auto">
              We go the extra mile to ensure every journey is safe, comfortable, and reliable.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {reasons.map((reason, index) => (
              <RevealWrapper key={index}>
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-brand-border flex flex-col md:flex-row gap-10 items-start">
                  
                  <div className="w-24 h-24 shrink-0 rounded-2xl bg-sky flex items-center justify-center border-2 border-teal-light">
                    <reason.icon className="w-12 h-12 text-teal" />
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-3xl font-display font-bold text-ink mb-4">{reason.title}</h2>
                    <p className="text-lg text-text-light font-medium mb-8 leading-relaxed">
                      {reason.description}
                    </p>
                    
                    <div className="grid sm:grid-cols-3 gap-4">
                      {reason.points.map((point, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-teal" />
                          <span className="font-bold text-sm text-ink">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper className="mt-20">
            <div className="bg-gradient-to-br from-teal to-teal-dark rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 relative z-10">Experience the Difference Today</h2>
              <p className="text-teal-light text-lg font-medium max-w-2xl mx-auto mb-10 relative z-10">
                Join thousands of satisfied clients who trust Seattle Mobility Solutions for their medical transportation needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4 relative z-10">
                <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-teal hover:bg-sky px-8">
                  Book Your Ride
                </a>
                <Link href="/contact" className="btn-secondary text-white border-white hover:bg-white/10 hover:text-white px-8">
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

    </div>
  );
}
