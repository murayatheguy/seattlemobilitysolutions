import { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { AddressAutocomplete } from "@/components/AddressAutocomplete";

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact & Book | Seattle Mobility Solutions';
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    serviceType: "wheelchair",
    pickupDate: "",
    pickupTime: "",
    pickupAddress: "",
    dropoffAddress: "",
    specialRequirements: ""
  });
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, roundTrip: false })
      });
      setSuccessMsg("✓ Request Received — We'll call you shortly!");
      setFormData({ 
        firstName: "", lastName: "", phone: "", email: "", 
        serviceType: "wheelchair", pickupDate: "", pickupTime: "", 
        pickupAddress: "", dropoffAddress: "", specialRequirements: "" 
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-[72px] bg-off">
      <Nav />
      <SEO title="Contact Us" description="Book a ride or get in touch with Seattle Mobility Solutions." />
      
      {/* 1. Hero */}
      <section className="py-20 text-center bg-white border-b border-brand-border">
        <div className="max-w-3xl mx-auto px-4">
          <RevealWrapper>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-navy mb-6">Book a Ride</h1>
            <p className="text-lg text-brand-text font-medium">
              Fill out the form below to request a ride, or call us directly at (425) 598-5404.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* 2 & 3. Form & Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            <RevealWrapper>
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-border">
                <h2 className="text-3xl font-display font-bold text-navy mb-8">Request Service</h2>
                
                {successMsg ? (
                  <div className="bg-teal-light text-teal-dark p-8 rounded-2xl border border-teal/20 text-center py-16">
                    <CheckCircle2 className="w-16 h-16 text-teal mx-auto mb-4" />
                    <p className="font-bold text-xl">{successMsg}</p>
                    <button onClick={() => setSuccessMsg("")} className="mt-6 text-teal font-bold hover:underline">Submit another request</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">First Name</label>
                        <input required type="text" className="input-field" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Last Name</label>
                        <input required type="text" className="input-field" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">Phone</label>
                        <input required type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Email</label>
                        <input required type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>

                    <div>
                      <label className="input-label">Service Type</label>
                      <select className="input-field" value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value})}>
                        <option value="ambulatory">Ambulatory Transport</option>
                        <option value="wheelchair">Wheelchair Transport</option>
                        <option value="gurney">Stretcher / Gurney</option>
                        <option value="equipment">Equipment Rental</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="input-label">Date</label>
                        <input required type="date" className="input-field" value={formData.pickupDate} onChange={e => setFormData({...formData, pickupDate: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Time</label>
                        <input required type="time" className="input-field" value={formData.pickupTime} onChange={e => setFormData({...formData, pickupTime: e.target.value})} />
                      </div>
                    </div>

                    <div>
                      <label className="input-label">Pickup Address</label>
                      <AddressAutocomplete
                        required
                        className="input-field"
                        value={formData.pickupAddress}
                        onChange={v => setFormData({...formData, pickupAddress: v})}
                        placeholder="Start typing a pickup address…"
                      />
                    </div>

                    <div>
                      <label className="input-label">Destination Address</label>
                      <AddressAutocomplete
                        required
                        className="input-field"
                        value={formData.dropoffAddress}
                        onChange={v => setFormData({...formData, dropoffAddress: v})}
                        placeholder="Clinic, hospital, or full address…"
                      />
                    </div>

                    <div>
                      <label className="input-label">Special Notes</label>
                      <textarea rows={3} className="input-field resize-none" value={formData.specialRequirements} onChange={e => setFormData({...formData, specialRequirements: e.target.value})}></textarea>
                    </div>

                    <button type="submit" className="btn-primary w-full py-4 text-lg mt-2 bg-navy hover:bg-navy-mid shadow-navy/20" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Request Ride & Get a Quote →"}
                    </button>
                  </form>
                )}
              </div>
            </RevealWrapper>

            <RevealWrapper className="delay-200">
              <div className="space-y-8 h-full flex flex-col">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-brand-border">
                  <h3 className="text-2xl font-bold text-navy mb-6">Contact Info</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-mist text-teal rounded-full flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-text-light font-medium text-sm">Call us 24/7</p>
                        <a href="tel:4255985404" className="text-navy font-bold text-lg hover:text-teal transition-colors">(425) 598-5404</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-mist text-teal rounded-full flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-text-light font-medium text-sm">Email</p>
                        <a href="mailto:info@mobilityseattle.com" className="text-navy font-bold text-lg hover:text-teal transition-colors">info@mobilityseattle.com</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-mist text-teal rounded-full flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-text-light font-medium text-sm">Hours</p>
                        <p className="text-navy font-bold text-lg">Transport: 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-grow rounded-3xl overflow-hidden relative min-h-[320px] shadow-md border border-brand-border">
                  <iframe
                    title="Seattle Mobility Solutions service area — Federal Way, WA"
                    src="https://maps.google.com/maps?q=Federal+Way,+WA+98003&t=&z=12&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: 320 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm border border-brand-border">
                    <MapPin className="w-4 h-4 text-teal flex-shrink-0" />
                    <span className="text-xs font-bold text-navy">Federal Way, WA · Serving Puget Sound</span>
                  </div>
                </div>
              </div>
            </RevealWrapper>

          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-24 bg-white border-t border-brand-border">
        <div className="max-w-3xl mx-auto px-4">
          <RevealWrapper>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy mb-4">Frequently Asked Questions</h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-brand-border">
                <AccordionTrigger className="text-navy font-bold text-lg hover:text-teal hover:no-underline text-left">Does insurance cover NEMT?</AccordionTrigger>
                <AccordionContent className="text-brand-text font-medium text-base">
                  Many Medicaid and Medicare Advantage plans cover Non-Emergency Medical Transportation (NEMT) for approved medical appointments. Private insurance coverage varies. We recommend contacting your insurance provider or broker to verify your specific benefits prior to booking.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border-brand-border">
                <AccordionTrigger className="text-navy font-bold text-lg hover:text-teal hover:no-underline text-left">What areas do you serve?</AccordionTrigger>
                <AccordionContent className="text-brand-text font-medium text-base">
                  We serve the entire Puget Sound region. Headquartered in Federal Way, our regular service area includes Seattle, Tacoma, Bellevue, Renton, Kent, Auburn, Puyallup, and Olympia. We can arrange long-distance transports across Washington State upon request.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-brand-border">
                <AccordionTrigger className="text-navy font-bold text-lg hover:text-teal hover:no-underline text-left">Do you provide 24/7 service?</AccordionTrigger>
                <AccordionContent className="text-brand-text font-medium text-base">
                  Yes, we operate 24 hours a day, 7 days a week. Healthcare doesn't stop at 5 PM, so neither do we. Whether you need a late-night hospital discharge or an early morning dialysis appointment, we are available. Advanced booking is recommended for overnight hours.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-brand-border">
                <AccordionTrigger className="text-navy font-bold text-lg hover:text-teal hover:no-underline text-left">What equipment do you provide?</AccordionTrigger>
                <AccordionContent className="text-brand-text font-medium text-base">
                  We provide specially equipped wheelchair vans with hydraulic lifts, comfortable medical cots (gurneys) for bed-bound patients, and standard vehicles for ambulatory transport. We also offer medical equipment rentals like scooters and hospital beds delivered to your home.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </RevealWrapper>
        </div>
      </section>

      <Footer />
    </div>
  );
}
