import { useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { HeartHandshake, ShieldCheck, Clock, Users } from "lucide-react";

export default function About() {
  useEffect(() => {
    document.title = 'About Us | Seattle Mobility Solutions';
  }, []);

  return (
    <div className="flex flex-col min-h-screen pt-[72px] bg-white">
      <Nav />
      <SEO title="About Us" description="Learn about Seattle Mobility Solutions, founded by Francis and Sara Mwangi." />

      {/* 1. Hero */}
      <section className="bg-gradient-to-b from-teal-light to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <div className="inline-flex items-center justify-center px-4 py-2 bg-white rounded-full border border-teal/20 text-teal-dark font-bold text-sm mb-8 shadow-sm">
              Est. 2017 · Francis & Sara Mwangi
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-navy mb-8">
              Founded on <em className="font-serif italic text-teal">compassion</em>
            </h1>
            <p className="text-xl text-brand-text font-medium max-w-3xl mx-auto leading-relaxed">
              Seattle Mobility Solutions is a family-owned non-emergency medical transportation provider dedicated to restoring independence and dignity to our community.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* 2 & 3. Mission & Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <div className="relative">
                <div className="absolute inset-0 bg-teal translate-x-4 translate-y-4 rounded-3xl" />
                <div className="relative rounded-3xl overflow-hidden shadow-xl bg-mist border border-brand-border">
                  <img src={`${import.meta.env.BASE_URL}images/about-team.png`} alt="Team" className="w-full h-[500px] object-cover mix-blend-multiply" />
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper className="delay-200">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy mb-6">Our Founding Story</h2>
              <div className="space-y-6 text-lg text-brand-text font-medium">
                <p>
                  Seattle Mobility Solutions was founded in 2017 by Francis and Sara Mwangi. Recognizing a critical gap in reliable, compassionate medical transportation in the Federal Way area, they set out to create a service built on empathy.
                </p>
                <blockquote className="border-l-4 border-teal pl-6 py-2 my-8 text-navy font-serif italic text-xl">
                  "We saw patients missing critical appointments simply because they lacked safe transport. We wanted to build a company that treats every passenger like our own family."
                  <footer className="text-sm font-sans font-bold text-teal mt-2">— Francis Mwangi</footer>
                </blockquote>
                <p>
                  Today, we operate a diverse fleet of specialized vehicles equipped to handle ambulatory, wheelchair, and gurney transports. Despite our growth, our core mission remains the same: to provide safe, punctual, and caring transport that gives peace of mind to patients and their loved ones.
                </p>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* 4. Values grid */}
      <section className="py-24 bg-mist border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-navy mb-6">Our Core Values</h2>
              <p className="text-lg text-brand-text font-medium">The principles that guide every mile we drive.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: ShieldCheck, title: "Safety First", desc: "Uncompromising standards for vehicle maintenance and driver training." },
                { icon: Clock, title: "Reliability", desc: "Being on time isn't a goal; it's a guarantee for medical appointments." },
                { icon: HeartHandshake, title: "Compassion", desc: "Patience, respect, and dignity for every passenger, every time." },
                { icon: Users, title: "Community", desc: "Building lasting relationships with healthcare providers and families." }
              ].map((v, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-brand-border shadow-sm flex gap-6 items-start hover:border-teal transition-colors">
                  <div className="w-16 h-16 shrink-0 bg-teal-light text-teal rounded-full flex items-center justify-center">
                    <v.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">{v.title}</h3>
                    <p className="text-text-light font-medium leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <RevealWrapper>
            <h2 className="text-4xl font-display font-bold text-navy mb-8">Experience our standard of care</h2>
            <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-primary text-lg px-10 py-4">
              Book a Ride Today
            </a>
          </RevealWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
}
