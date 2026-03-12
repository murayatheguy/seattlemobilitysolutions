import { useState } from "react";
import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useCreateBooking } from "@workspace/api-client-react";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function Book() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState("");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceType: "wheelchair" as "wheelchair" | "gurney" | "ambulatory",
    pickupAddress: "",
    dropoffAddress: "",
    pickupDate: "",
    pickupTime: "",
    roundTrip: false,
    specialRequirements: ""
  });

  const bookMutation = useCreateBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookMutation.mutate({
      data: formData
    }, {
      onSuccess: (data) => {
        setConfirmationNumber(data.confirmationNumber);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: (err) => {
        alert("Failed to create booking. Please check your details and try again.");
      }
    });
  };

  if (isSuccess) {
    return (
      <PageWrapper className="bg-gray-50/50 flex items-center justify-center">
        <SEO title="Booking Confirmed" description="Your ride has been successfully booked." />
        <div className="max-w-2xl mx-auto px-4 w-full">
          <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-border text-center">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckCircle className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">Booking Confirmed!</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Thank you, {formData.firstName}. We have received your transportation request.
            </p>
            
            <div className="bg-secondary/50 rounded-2xl p-6 mb-10 border border-secondary inline-block mx-auto min-w-[300px]">
              <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-2">Confirmation Number</p>
              <p className="text-3xl font-mono font-bold text-primary tracking-widest">{confirmationNumber}</p>
            </div>

            <p className="text-foreground mb-8">
              Our dispatch team will contact you at <strong>{formData.phone}</strong> shortly to confirm details and finalize pricing.
            </p>

            <Link href="/" className="btn-primary">
              Return Home
            </Link>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="bg-gray-50/50">
      <SEO title="Book a Ride" description="Schedule your medical transportation service online." />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Schedule Transportation</h1>
          <p className="text-lg text-muted-foreground">
            Please provide your details below. Our team will review your request and confirm shortly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-border space-y-8">
          
          {/* Section: Patient Info */}
          <div>
            <h2 className="text-xl font-display font-bold border-b pb-3 mb-6">Patient Details</h2>
            <div className="grid sm:grid-cols-2 gap-6">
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

          {/* Section: Trip Details */}
          <div>
            <h2 className="text-xl font-display font-bold border-b pb-3 mb-6">Trip Details</h2>
            <div className="space-y-6">
              
              <div>
                <label className="input-label">Service Type Needed</label>
                <select 
                  className="input-field appearance-none"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({...formData, serviceType: e.target.value as any})}
                  required
                >
                  <option value="wheelchair">Wheelchair Transportation</option>
                  <option value="gurney">Gurney / Stretcher Transport</option>
                  <option value="ambulatory">Ambulatory Assistance</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="input-label">Pickup Address</label>
                  <input required type="text" className="input-field" placeholder="Full address" value={formData.pickupAddress} onChange={e => setFormData({...formData, pickupAddress: e.target.value})} />
                </div>
                <div>
                  <label className="input-label">Dropoff Address</label>
                  <input required type="text" className="input-field" placeholder="Full address (e.g. Clinic Name)" value={formData.dropoffAddress} onChange={e => setFormData({...formData, dropoffAddress: e.target.value})} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="input-label flex items-center gap-2"><Calendar className="w-4 h-4"/> Pickup Date</label>
                  <input required type="date" className="input-field" value={formData.pickupDate} onChange={e => setFormData({...formData, pickupDate: e.target.value})} />
                </div>
                <div>
                  <label className="input-label flex items-center gap-2"><Clock className="w-4 h-4"/> Pickup Time</label>
                  <input required type="time" className="input-field" value={formData.pickupTime} onChange={e => setFormData({...formData, pickupTime: e.target.value})} />
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-border">
                <input 
                  type="checkbox" 
                  id="roundTrip"
                  className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                  checked={formData.roundTrip}
                  onChange={(e) => setFormData({...formData, roundTrip: e.target.checked})}
                />
                <label htmlFor="roundTrip" className="font-medium text-foreground cursor-pointer select-none">
                  Book as a Round Trip (Return later)
                </label>
              </div>

              <div>
                <label className="input-label">Special Requirements / Notes (Optional)</label>
                <textarea 
                  rows={3} 
                  className="input-field resize-none" 
                  placeholder="e.g. Needs oxygen, bariatric chair, traveling with caregiver..."
                  value={formData.specialRequirements}
                  onChange={e => setFormData({...formData, specialRequirements: e.target.value})}
                ></textarea>
              </div>

            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              className="btn-primary w-full text-lg py-4"
              disabled={bookMutation.isPending}
            >
              {bookMutation.isPending ? "Submitting Request..." : "Submit Booking Request"}
            </button>
            <p className="text-center text-sm text-muted-foreground mt-4">
              By submitting this request, you agree to our terms of service. No payment is required until confirmation.
            </p>
          </div>

        </form>
      </div>
    </PageWrapper>
  );
}
