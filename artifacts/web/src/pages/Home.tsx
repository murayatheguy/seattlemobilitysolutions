import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ArrowRight, ShieldCheck, Clock, HeartHandshake, MapPin, Star } from "lucide-react";

export default function Home() {
  return (
    <PageWrapper className="!pt-0 !pb-0">
      <SEO 
        title="Non-Emergency Medical Transportation" 
        description="MedRide provides safe, reliable, and compassionate wheelchair and gurney transportation services. Book your ride today."
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Gradient Wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100/50 -z-20" />
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 font-semibold text-sm mb-6 border border-blue-200 shadow-sm">
                <ShieldCheck className="w-4 h-4" />
                Licensed & Insured Medical Transport
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-foreground leading-[1.1] mb-6">
                Safe, Compassionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Medical Transport</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                Whether you need a wheelchair van, a gurney transport, or simple ambulatory assistance, our trained professionals ensure you arrive safely and on time.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/book" className="btn-primary text-lg">
                  Book a Ride Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/quote" className="btn-secondary text-lg bg-white border border-border hover:bg-gray-50">
                  Get a Quick Quote
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-6 pt-8 border-t">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden">
                      <img src={`https://images.unsplash.com/photo-157${i}014524250-8b0124317131?w=100&h=100&fit=crop`} alt="Customer" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-sm font-medium text-foreground">Trusted by 500+ Families</p>
                </div>
              </div>
            </div>

            {/* Hero Image / Visual */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
                  alt="MedRide Transport Van" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -left-8 glass-card p-6 flex items-center gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-300">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-bold text-foreground">24/7 Availability</p>
                  <p className="text-sm text-muted-foreground">Always ready when you need us</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Comprehensive Transport Services</h2>
            <p className="text-lg text-muted-foreground">We provide a range of specialized vehicles tailored to your specific mobility requirements.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Wheelchair Transport",
                desc: "Specially equipped vans with ADA-compliant lifts for safe and comfortable wheelchair travel.",
                icon: HeartHandshake,
                img: "service-wheelchair.png"
              },
              {
                title: "Gurney / Stretcher",
                desc: "Bed-bound transport with medical cots and trained staff to ensure a smooth, secure journey.",
                icon: ShieldCheck,
                img: "service-gurney.png"
              },
              {
                title: "Ambulatory Assistance",
                desc: "Door-to-door assistance for individuals who can walk but need a steady hand and support.",
                icon: MapPin,
                img: "service-ambulatory.png"
              }
            ].map((srv, i) => (
              <div key={i} className="bg-background rounded-3xl p-6 shadow-lg shadow-blue-900/5 border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group">
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-muted">
                  <img src={`${import.meta.env.BASE_URL}images/${srv.img}`} alt={srv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">{srv.desc}</p>
                <Link href="/services" className="inline-flex items-center text-primary font-semibold hover:text-blue-700">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#fff 2px, transparent 2px)", backgroundSize: "32px 32px" }} />
        
        <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready for a comfortable ride?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Get an instant estimate online, or schedule your transport directly through our booking portal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-primary bg-white text-primary hover:bg-gray-50 shadow-xl">
              Schedule Transport
            </Link>
            <Link href="/quote" className="btn-secondary bg-transparent text-white border-2 border-white hover:bg-white/10">
              Calculate Cost
            </Link>
          </div>
        </div>
      </section>

    </PageWrapper>
  );
}
