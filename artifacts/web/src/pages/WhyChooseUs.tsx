import { useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Clock, HeartHandshake, Headphones, CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  useEffect(() => {
    document.title = 'Why Choose Us | Seattle Mobility Solutions';
  }, []);

  const reasons = [
    {
      icon: ShieldCheck,
      color: "teal",
      bgClass: "bg-teal/10",
      textClass: "text-teal",
      title: "Safety First",
      description: "Safety is woven into everything we do. Our entire fleet undergoes rigorous, scheduled maintenance. All vehicles are equipped with ADA-compliant hydraulic lifts, 4-point securement systems, and comprehensive first-aid kits. We don't cut corners when it comes to your wellbeing.",
      points: ["Daily vehicle inspections", "ADA-compliant equipment", "CPR & First-Aid certified staff", "Rigorous background checks"]
    },
    {
      icon: Clock,
      color: "navy",
      bgClass: "bg-navy/10",
      textClass: "text-navy",
      title: "Always On Time",
      description: "Medical appointments are time-sensitive. We understand the stress of running late for a doctor's visit or a dialysis treatment. Our advanced dispatch routing software and dedicated drivers ensure that we arrive when we say we will.",
      points: ["Advanced routing software", "Real-time traffic monitoring", "Buffer times built into schedules", "Appointment-aware dispatching"]
    },
    {
      icon: HeartHandshake,
      color: "orange",
      bgClass: "bg-orange-500/10",
      textClass: "text-orange-500",
      title: "Genuine Compassion",
      description: "We aren't just a taxi service; we are medical transportation professionals. Our drivers are trained in patient care, safe transfer techniques, and empathetic communication. We treat every rider with the dignity and patience they deserve.",
      points: ["Bed-to-bed service available", "Patience with mobility challenges", "Friendly, respectful drivers", "Caregiver communication training"]
    },
    {
      icon: Headphones,
      color: "purple",
      bgClass: "bg-purple-500/10",
      textClass: "text-purple-500",
      title: "24/7 Available",
      description: "Healthcare needs don't stop at 5 PM, and neither do we. Whether you have a late-night hospital discharge or an early morning appointment, our dispatch and support team is available around the clock.",
      points: ["24/7 Dispatch center", "No late-night surcharges", "Emergency transport ready", "Easy online & phone booking"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-[72px] bg-off">
      <Nav />
      <SEO title="Why Choose Us" description="Discover why Seattle Mobility Solutions is the trusted choice for medical transportation." />

      <section className="py-24 bg-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920')] bg-cover bg-center" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <RevealWrapper>
            <span className="text-teal font-bold tracking-widest uppercase text-sm mb-4 block">Our Standards</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">Why Choose Us?</h1>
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
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-md border border-brand-border flex flex-col md:flex-row gap-10 items-start hover:shadow-lg transition-shadow">
                  
                  <div className={`w-24 h-24 shrink-0 rounded-2xl flex items-center justify-center ${reason.bgClass}`}>
                    <reason.icon className={`w-12 h-12 ${reason.textClass}`} />
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-3xl font-display font-bold text-navy mb-4">{reason.title}</h2>
                    <p className="text-lg text-brand-text font-medium mb-8 leading-relaxed">
                      {reason.description}
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      {reason.points.map((point, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className={`w-6 h-6 ${reason.textClass}`} />
                          <span className="font-bold text-navy">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper className="mt-20">
            <div className="bg-gradient-to-br from-teal to-teal-dark rounded-3xl p-10 md:p-16 text-center shadow-2xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Experience the Difference Today</h2>
              <p className="text-teal-light text-lg font-medium max-w-2xl mx-auto mb-10">
                Join thousands of satisfied clients who trust Seattle Mobility Solutions for their medical transportation needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-teal hover:bg-mist py-4 px-8 text-lg">
                  Book Your Ride
                </a>
                <Link href="/contact" className="btn-secondary py-4 px-8 text-lg border-white text-white bg-transparent hover:bg-white/10 hover:text-white">
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
}
