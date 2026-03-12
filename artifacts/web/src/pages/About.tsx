import { useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { HeartHandshake, Target, ShieldCheck, Users } from "lucide-react";

export default function About() {
  useEffect(() => {
    document.title = 'About Us | Seattle Mobility Solutions';
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <SEO title="About Us" description="Learn about Seattle Mobility Solutions, founded by Francis and Sara Mwangi." />

      {/* Hero */}
      <section className="bg-sky py-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal text-white rounded-2xl mb-8 shadow-lg shadow-teal/20 rotate-3">
              <HeartHandshake className="w-8 h-8 -rotate-3" />
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-ink mb-6">
              Driven by <em>Compassion</em>
            </h1>
            <p className="text-xl text-text-light font-medium max-w-3xl mx-auto leading-relaxed">
              Seattle Mobility Solutions is a family-owned non-emergency medical transportation provider dedicated to restoring independence and dignity to our community.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <div className="relative">
                <div className="absolute inset-0 bg-teal translate-x-4 translate-y-4 rounded-3xl" />
                <div className="relative rounded-3xl overflow-hidden shadow-xl bg-off-white border border-brand-border">
                  <img src={`${import.meta.env.BASE_URL}images/about-team.png`} alt="Team" className="w-full h-[500px] object-cover" />
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper className="delay-200">
              <h2 className="text-3xl font-display font-bold text-ink mb-6">Our Founding Story</h2>
              <div className="space-y-6 text-lg text-text-light font-medium">
                <p>
                  Seattle Mobility Solutions was founded in 2017 by Francis and Sara Mwangi. Recognizing a critical gap in reliable, compassionate medical transportation in the Federal Way area, they set out to create a service built on empathy.
                </p>
                <p>
                  "We saw patients missing critical appointments simply because they lacked safe transport," says Francis. "We wanted to build a company that treats every passenger like our own family."
                </p>
                <p>
                  Today, we operate a diverse fleet of specialized vehicles equipped to handle ambulatory, wheelchair, and gurney transports. Despite our growth, our core mission remains the same: to provide safe, punctual, and caring transport that gives peace of mind to patients and their loved ones.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-10 p-6 bg-sky rounded-2xl border border-brand-border">
                <div>
                  <h4 className="text-4xl font-display font-extrabold text-teal mb-2">2017</h4>
                  <p className="font-bold text-ink">Year Founded</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-extrabold text-teal mb-2">10k+</h4>
                  <p className="font-bold text-ink">Safe Transports</p>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-6">Our Core Values</h2>
              <p className="text-lg text-text-light font-medium">The principles that guide every mile we drive.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, title: "Safety First", desc: "Uncompromising standards for vehicle maintenance and driver training." },
                { icon: Target, title: "Reliability", desc: "Being on time isn't a goal; it's a guarantee for medical appointments." },
                { icon: HeartHandshake, title: "Empathy", desc: "Patience, respect, and dignity for every passenger, every time." },
                { icon: Users, title: "Community", desc: "Building lasting relationships with healthcare providers and families." }
              ].map((v, i) => (
                <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center hover:bg-white/10 transition-colors">
                  <div className="w-16 h-16 mx-auto bg-teal text-white rounded-full flex items-center justify-center mb-6">
                    <v.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                  <p className="text-white/70 font-medium">{v.desc}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}
