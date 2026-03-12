import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Shield, Users, Heart, Target } from "lucide-react";

export default function About() {
  return (
    <PageWrapper>
      <SEO title="About Us" description="Learn about MedRide Transport's mission and our dedicated team." />
      
      {/* Hero */}
      <section className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Mission is Your Mobility</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              We started MedRide with a simple belief: everyone deserves safe, dignified, and reliable access to healthcare and their community.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Image */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">A Legacy of Care</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Founded by former healthcare professionals, MedRide Transport understands the anxieties and challenges associated with medical mobility. We saw firsthand the gap between medical facilities and safe home environments.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Today, we operate a specialized fleet of modern, meticulously maintained vehicles. Our team goes through rigorous training—not just in safe driving and equipment handling, but in patient care, CPR, and compassionate communication.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t pt-8">
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-2">10k+</h4>
                  <p className="text-sm font-medium text-foreground">Trips Completed</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-2">100%</h4>
                  <p className="text-sm font-medium text-foreground">Safety Record</p>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/about-team.png`}
                alt="MedRide Team" 
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Our Core Values</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Safety First", desc: "Rigorous vehicle maintenance and extensive staff training ensure absolute safety." },
              { icon: Heart, title: "Compassion", desc: "We treat every passenger with the dignity, respect, and patience they deserve." },
              { icon: Target, title: "Reliability", desc: "Punctuality isn't optional when it comes to medical appointments." },
              { icon: Users, title: "Community", desc: "Building strong bonds with facilities and families to support community health." }
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
                <div className="w-14 h-14 mx-auto bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageWrapper>
  );
}
