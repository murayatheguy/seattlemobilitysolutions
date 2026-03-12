import { useState } from "react";
import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useSubmitContact } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  
  const [successMsg, setSuccessMsg] = useState("");

  const contactMutation = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({
      data: formData
    }, {
      onSuccess: () => {
        setSuccessMsg("Thank you for your message. We will get back to you shortly.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    });
  };

  return (
    <PageWrapper>
      <SEO title="Contact Us" description="Get in touch with MedRide Transport for inquiries and support." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions about our services, pricing, or availability? Our support team is available 24/7 to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-display font-bold mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Phone / Dispatch</h3>
                  <p className="text-muted-foreground mb-1">Available 24/7 for bookings and urgent requests.</p>
                  <p className="text-primary font-bold text-xl">(800) 555-RIDE</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email</h3>
                  <p className="text-muted-foreground mb-1">For general inquiries and partnerships.</p>
                  <p className="font-medium">care@medridetransport.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Headquarters</h3>
                  <p className="text-muted-foreground">
                    123 Medical Center Blvd, Suite 400<br />
                    Healthcare City, HC 90210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Hours of Operation</h3>
                  <p className="text-muted-foreground">
                    Transport: 24 Hours / 7 Days a week<br />
                    Office Admin: Mon-Fri, 8am - 6pm
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-border">
            <h2 className="text-2xl font-display font-bold mb-6">Send a Message</h2>
            
            {successMsg ? (
              <div className="bg-green-50 text-green-700 p-6 rounded-xl border border-green-200">
                <p className="font-bold">{successMsg}</p>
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

                <button 
                  type="submit" 
                  className="btn-primary w-full flex justify-center items-center gap-2"
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}
