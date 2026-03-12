import { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { useCalculateQuote } from "@workspace/api-client-react";
import { Calculator, MapPin, Navigation, Car, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function Quote() {
  useEffect(() => {
    document.title = 'Quote Calculator | Seattle Mobility Solutions';
  }, []);

  const [formData, setFormData] = useState({
    serviceType: "wheelchair" as "wheelchair" | "gurney" | "ambulatory",
    distanceMiles: "",
    roundTrip: false,
    pickupAddress: "",
    dropoffAddress: ""
  });

  const quoteMutation = useCalculateQuote();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.distanceMiles || isNaN(Number(formData.distanceMiles))) {
      alert("Please enter a valid distance in miles.");
      return;
    }

    quoteMutation.mutate({
      data: {
        serviceType: formData.serviceType,
        distanceMiles: Number(formData.distanceMiles),
        roundTrip: formData.roundTrip,
        pickupAddress: formData.pickupAddress,
        dropoffAddress: formData.dropoffAddress
      }
    });
  };

  return (
    <div className="bg-off-white min-h-screen">
      <SEO title="Quote Calculator" description="Estimate the cost of your non-emergency medical transportation instantly." />
      
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <RevealWrapper>
            <div className="text-center mb-16">
              <div className="w-20 h-20 bg-teal text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal/20">
                <Calculator className="w-10 h-10" />
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-ink mb-6">Estimate Trip Cost</h1>
              <p className="text-lg text-text-light font-medium max-w-2xl mx-auto">
                Get a transparent, instant estimate for your transportation needs. No hidden fees.
              </p>
            </div>
          </RevealWrapper>

          <div className="grid md:grid-cols-5 gap-8">
            <RevealWrapper className="md:col-span-3">
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-border h-full">
                <div className="space-y-6">
                  
                  <div>
                    <label className="input-label">Service Type</label>
                    <select 
                      className="input-field appearance-none bg-no-repeat bg-white" 
                      style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2309b89d%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}
                      value={formData.serviceType}
                      onChange={(e) => setFormData({...formData, serviceType: e.target.value as any})}
                      required
                    >
                      <option value="wheelchair">Wheelchair Ride Service</option>
                      <option value="gurney">Stretcher / Gurney</option>
                      <option value="ambulatory">Ambulatory Transportation</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="input-label flex items-center gap-1.5"><MapPin className="w-4 h-4 text-teal" /> Pickup City/Zip</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        placeholder="e.g. Federal Way"
                        value={formData.pickupAddress}
                        onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="input-label flex items-center gap-1.5"><Navigation className="w-4 h-4 text-teal" /> Dropoff City/Zip</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        placeholder="e.g. Hospital"
                        value={formData.dropoffAddress}
                        onChange={(e) => setFormData({...formData, dropoffAddress: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="input-label flex items-center gap-1.5"><Car className="w-4 h-4 text-teal" /> Estimated Distance (Miles)</label>
                    <input 
                      type="number" 
                      min="1" step="0.1"
                      className="input-field" 
                      placeholder="Enter miles"
                      value={formData.distanceMiles}
                      onChange={(e) => setFormData({...formData, distanceMiles: e.target.value})}
                      required
                    />
                    <p className="text-xs text-text-light font-bold mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Estimate distance via Google Maps for accuracy.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 p-5 bg-sky rounded-2xl border border-teal-light cursor-pointer" onClick={() => setFormData({...formData, roundTrip: !formData.roundTrip})}>
                    <input 
                      type="checkbox" 
                      id="roundTrip"
                      className="w-5 h-5 text-teal border-brand-border rounded focus:ring-teal pointer-events-none"
                      checked={formData.roundTrip}
                      readOnly
                    />
                    <label className="font-bold text-ink cursor-pointer select-none">
                      This is a Round Trip
                    </label>
                  </div>

                  <button type="submit" className="btn-primary w-full text-lg py-4 mt-6" disabled={quoteMutation.isPending}>
                    {quoteMutation.isPending ? "Calculating..." : "Calculate Quote"}
                  </button>

                </div>
              </form>
            </RevealWrapper>

            <RevealWrapper className="md:col-span-2 h-full delay-100">
              <div className="bg-ink text-white rounded-3xl p-8 md:p-10 shadow-2xl h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[300px] h-[300px] bg-teal/20 rounded-full blur-3xl -z-10" />
                
                <h3 className="text-2xl font-display font-bold mb-8">Quote Summary</h3>

                {quoteMutation.data ? (
                  <div className="space-y-8 flex-grow animate-in fade-in zoom-in duration-300">
                    <div className="pb-8 border-b border-white/20">
                      <p className="text-teal-light text-sm font-bold uppercase tracking-widest mb-2">Estimated Total</p>
                      <p className="text-6xl font-display font-extrabold text-teal">${quoteMutation.data.estimatedCost.toFixed(2)}</p>
                    </div>

                    <div className="space-y-4 font-medium text-white/80">
                      <div className="flex justify-between items-center">
                        <span>Base Fare ({quoteMutation.data.breakdown.serviceType})</span>
                        <span className="font-bold text-white">${quoteMutation.data.baseFare.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Mileage Fee ({quoteMutation.data.breakdown.distanceMiles} mi)</span>
                        <span className="font-bold text-white">${quoteMutation.data.distanceFee.toFixed(2)}</span>
                      </div>
                      {quoteMutation.data.breakdown.roundTrip && (
                        <div className="flex justify-between items-center text-teal-light">
                          <span>Round Trip Addition</span>
                          <span className="font-bold">${quoteMutation.data.roundTripFee.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-8 mt-auto">
                      <a href="https://ridewithokapi.com/book" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 bg-teal text-white rounded-full font-bold shadow-lg hover:bg-teal-light hover:text-teal-dark transition-colors text-lg">
                        Book This Ride
                      </a>
                      <p className="text-xs text-white/50 font-medium mt-4 text-center">
                        *This is an estimate. Final cost may vary based on exact routing, tolls, and wait times.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-white/40">
                    <Calculator className="w-16 h-16 mb-4 opacity-50" />
                    <p className="text-center font-medium text-lg">Fill out the form to generate your instant quote.</p>
                  </div>
                )}
              </div>
            </RevealWrapper>

          </div>
        </div>
      </section>
    </div>
  );
}
