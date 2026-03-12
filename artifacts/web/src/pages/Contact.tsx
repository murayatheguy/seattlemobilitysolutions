import { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { useSubmitContact } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Us | Seattle Mobility Solutions';
  }, []);

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", subject: "", message: ""
  });
  const [successMsg, setSuccessMsg] = useState("");
  const contactMutation = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({ data: formData }, {
      onSuccess: () => {
        setSuccessMsg("Thank you for your message. Our team will get back to you shortly.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    });
  };

  return (
    <div className="bg-off-white min-h-screen">
      <SEO title="Contact Us" description="Get in touch with Seattle Mobility Solutions for inquiries and support." />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <RevealWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-ink mb-6">Get in Touch</h1>
              <p className="text-lg text-text-light font-medium">
                Our support and dispatch team is available 24/7 to assist with bookings, quotes, and general inquiries.
              </p>
            </div>
          </RevealWrapper>

          <div className="grid lg:grid-cols-2 gap-16">
            
            <RevealWrapper className="delay-100">
              <h2 className="text-3xl font-display font-bold text-ink mb-8">Contact Information</h2>
              
              <div className="space-y-6">
                <a href="tel:4255985404" className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-brand-border hover:border-teal hover:shadow-md transition-all group">
                  <div className="w-14 h-14 bg-sky text-teal rounded-full flex items-center justify-center shrink-0 group-hover:bg-teal group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink mb-1 text-lg">Phone / Dispatch</h3>
                    <p className="text-text-light font-medium mb-1">Available 24/7 for bookings.</p>
                    <p className="text-teal font-bold text-xl">(425) 598-5404</p>
                  </div>
                </a>

                <a href="mailto:info@mobilityseattle.com" className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-brand-border hover:border-teal hover:shadow-md transition-all group">
                  <div className="w-14 h-14 bg-sky text-teal rounded-full flex items-center justify-center shrink-0 group-hover:bg-teal group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink mb-1 text-lg">Email</h3>
                    <p className="text-text-light font-medium mb-1">For general inquiries and quotes.</p>
                    <p className="font-bold text-teal">info@mobilityseattle.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-brand-border group">
                  <div className="w-14 h-14 bg-sky text-teal rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink mb-1 text-lg">Headquarters</h3>
                    <p className="text-text-light font-medium">Federal Way, Washington</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-brand-border group">
                  <div className="w-14 h-14 bg-sky text-teal rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink mb-1 text-lg">Hours of Operation</h3>
                    <p className="text-text-light font-medium">
                      Transport & Dispatch: 24/7<br />
                      Office Admin: Mon-Fri, 8am - 5pm
                    </p>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper className="delay-200">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-brand-border">
                <h2 className="text-3xl font-display font-bold text-ink mb-8">Send a Message</h2>
                
                {successMsg ? (
                  <div className="bg-teal-light text-teal-dark p-8 rounded-2xl border border-teal/20 text-center">
                    <CheckCircle2 className="w-16 h-16 text-teal mx-auto mb-4" />
                    <p className="font-bold text-xl">{successMsg}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="input-label">Your Name</label>
                        <input required type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div>
                        <label className="input-label">Phone Number</label>
                        <input type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                    </div>

                    <div>
                      <label className="input-label">Email Address</label>
                      <input required type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>

                    <div>
                      <label className="input-label">Subject</label>
                      <input type="text" className="input-field" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                    </div>

                    <div>
                      <label className="input-label">Message</label>
                      <textarea required rows={5} className="input-field resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                    </div>

                    <button type="submit" className="btn-primary w-full py-4 text-lg mt-4" disabled={contactMutation.isPending}>
                      {contactMutation.isPending ? "Sending..." : (
                        <span className="flex items-center justify-center gap-2">Send Message <Send className="w-5 h-5" /></span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </RevealWrapper>

          </div>
        </div>
      </section>
    </div>
  );
}
