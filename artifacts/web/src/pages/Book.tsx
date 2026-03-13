import { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { useCreateBooking } from "@workspace/api-client-react";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { AddressAutocomplete } from "@/components/AddressAutocomplete";

export default function Book() {
  useEffect(() => {
    document.title = 'Book a Ride | Seattle Mobility Solutions';
  }, []);

  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState("");
  
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    serviceType: "wheelchair" as "wheelchair" | "gurney" | "ambulatory",
    pickupAddress: "", dropoffAddress: "", pickupDate: "", pickupTime: "",
    roundTrip: false, specialRequirements: ""
  });

  const bookMutation = useCreateBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookMutation.mutate({ data: formData }, {
      onSuccess: (data) => {
        setConfirmationNumber(data.confirmationNumber);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: () => {
        alert("Failed to create booking. Please check your details and try again.");
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="bg-off-white min-h-[80vh] flex items-center justify-center py-20">
        <SEO title="Booking Confirmed" description="Your ride has been successfully booked." />
        <div className="max-w-2xl mx-auto px-4 w-full">
          <RevealWrapper>
            <div className="bg-white p-10 md:p-16 rounded-3xl shadow-2xl border border-brand-border text-center">
              <div className="w-24 h-24 bg-teal-light text-teal rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h1 className="text-4xl font-display font-extrabold text-ink mb-4">Request Received!</h1>
              <p className="text-xl text-text-light font-medium mb-10">
                Thank you, {formData.firstName}. We have received your transportation request.
              </p>
              
              <div className="bg-sky rounded-2xl p-8 mb-10 border border-teal/20 inline-block mx-auto min-w-[300px]">
                <p className="text-sm text-teal-dark font-bold uppercase tracking-widest mb-2">Confirmation Number</p>
                <p className="text-4xl font-mono font-extrabold text-ink tracking-wider">{confirmationNumber}</p>
              </div>

              <p className="text-ink font-medium mb-10 text-lg">
                Our dispatch team will contact you at <strong>{formData.phone}</strong> shortly to confirm details and finalize pricing.
              </p>

              <Link href="/" className="btn-primary px-10 py-4 text-lg">
                Return Home
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-off-white min-h-screen">
      <SEO title="Book a Ride" description="Schedule your medical transportation service online with Seattle Mobility Solutions." />
      
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <RevealWrapper>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-ink mb-6">Schedule Transport</h1>
              <p className="text-xl text-text-light font-medium max-w-2xl mx-auto">
                Provide your details below, and our dispatch team will contact you to confirm the booking.
              </p>
              
              <div className="mt-8 p-6 bg-teal text-white rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 text-left">
                <div>
                  <h4 className="font-bold text-lg">Prefer Okapi?</h4>
                  <p className="text-teal-light font-medium">You can also book directly through our Okapi portal.</p>
                </div>
                <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="btn-secondary text-ink border-white hover:bg-teal-light whitespace-nowrap shrink-0">
                  Book on Okapi
                </a>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper className="delay-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-brand-border">
              
              {/* Patient Info */}
              <div className="mb-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-teal text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                  <h2 className="text-2xl font-display font-bold text-ink">Patient Details</h2>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6 pl-0 md:pl-14">
                  <div>
                    <label className="input-label">First Name</label>
                    <input required type="text" className="input-field" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                  </div>
                  <div>
                    <label className="input-label">Last Name</label>
                    <input required type="text" className="input-field" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                  </div>
                  <div>
                    <label className="input-label">Email Address</label>
                    <input required type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div>
                    <label className="input-label">Phone Number</label>
                    <input required type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>
              </div>

              {/* Trip Details */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-teal text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                  <h2 className="text-2xl font-display font-bold text-ink">Trip Details</h2>
                </div>
                
                <div className="space-y-6 pl-0 md:pl-14">
                  
                  <div>
                    <label className="input-label">Service Type Needed</label>
                    <select className="input-field appearance-none bg-white" value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value as any})} required>
                      <option value="wheelchair">Wheelchair Ride Service</option>
                      <option value="gurney">Stretcher / Gurney Transport</option>
                      <option value="ambulatory">Ambulatory Transportation</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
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
                      <label className="input-label">Dropoff Address</label>
                      <AddressAutocomplete
                        required
                        className="input-field"
                        value={formData.dropoffAddress}
                        onChange={v => setFormData({...formData, dropoffAddress: v})}
                        placeholder="Clinic, hospital, or full address…"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="input-label flex items-center gap-2"><Calendar className="w-4 h-4 text-teal"/> Pickup Date</label>
                      <input required type="date" className="input-field" value={formData.pickupDate} onChange={e => setFormData({...formData, pickupDate: e.target.value})} />
                    </div>
                    <div>
                      <label className="input-label flex items-center gap-2"><Clock className="w-4 h-4 text-teal"/> Pickup Time</label>
                      <input required type="time" className="input-field" value={formData.pickupTime} onChange={e => setFormData({...formData, pickupTime: e.target.value})} />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5 bg-sky rounded-2xl border border-brand-border cursor-pointer" onClick={() => setFormData({...formData, roundTrip: !formData.roundTrip})}>
                    <input type="checkbox" id="roundTrip" className="w-5 h-5 text-teal border-brand-border rounded focus:ring-teal pointer-events-none" checked={formData.roundTrip} readOnly />
                    <label className="font-bold text-ink cursor-pointer select-none">
                      Book as a Round Trip (Return later)
                    </label>
                  </div>

                  <div>
                    <label className="input-label">Special Requirements / Notes (Optional)</label>
                    <textarea rows={4} className="input-field resize-none" placeholder="e.g. Needs oxygen, bariatric chair, traveling with caregiver..." value={formData.specialRequirements} onChange={e => setFormData({...formData, specialRequirements: e.target.value})}></textarea>
                  </div>

                  <div className="pt-6">
                    <button type="submit" className="btn-primary w-full text-xl py-5 shadow-xl" disabled={bookMutation.isPending}>
                      {bookMutation.isPending ? "Submitting Request..." : "Submit Booking Request"}
                    </button>
                    <p className="text-center text-sm font-bold text-text-light mt-4">
                      No payment is required until confirmation.
                    </p>
                  </div>

                </div>
              </div>
            </form>
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}
