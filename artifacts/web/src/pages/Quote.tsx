import { useState } from "react";
import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useCalculateQuote } from "@workspace/api-client-react";
import { Calculator, MapPin, Navigation, Car, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function Quote() {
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
    <PageWrapper className="bg-gray-50/50">
      <SEO title="Quote Calculator" description="Estimate the cost of your medical transportation instantly." />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calculator className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Estimate Your Trip Cost</h1>
          <p className="text-lg text-muted-foreground">
            Get a quick, transparent estimate for your transportation needs without hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          
          {/* Form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-border">
              
              <div className="space-y-6">
                
                <div>
                  <label className="input-label">Service Type</label>
                  <select 
                    className="input-field appearance-none bg-no-repeat" 
                    style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23111%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}
                    value={formData.serviceType}
                    onChange={(e) => setFormData({...formData, serviceType: e.target.value as any})}
                    required
                  >
                    <option value="wheelchair">Wheelchair Transportation</option>
                    <option value="gurney">Gurney / Stretcher</option>
                    <option value="ambulatory">Ambulatory Assistance</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="input-label flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> Pickup City/Zip</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="e.g. 90210"
                      value={formData.pickupAddress}
                      onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="input-label flex items-center gap-1.5"><Navigation className="w-4 h-4 text-primary" /> Dropoff City/Zip</label>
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
                  <label className="input-label flex items-center gap-1.5"><Car className="w-4 h-4 text-primary" /> Estimated Distance (Miles)</label>
                  <input 
                    type="number" 
                    min="1"
                    step="0.1"
                    className="input-field" 
                    placeholder="Enter total miles"
                    value={formData.distanceMiles}
                    onChange={(e) => setFormData({...formData, distanceMiles: e.target.value})}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Estimate distance via Google Maps for accuracy.
                  </p>
                </div>

                <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-secondary">
                  <input 
                    type="checkbox" 
                    id="roundTrip"
                    className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                    checked={formData.roundTrip}
                    onChange={(e) => setFormData({...formData, roundTrip: e.target.checked})}
                  />
                  <label htmlFor="roundTrip" className="font-medium text-foreground cursor-pointer select-none">
                    This is a Round Trip
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary w-full text-lg py-4 mt-4"
                  disabled={quoteMutation.isPending}
                >
                  {quoteMutation.isPending ? "Calculating..." : "Calculate Quote"}
                </button>

              </div>
            </form>
          </div>

          {/* Results Pane */}
          <div className="md:col-span-2">
            <div className="bg-primary text-white rounded-3xl p-6 sm:p-8 shadow-2xl h-full flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl -z-10" />
              
              <h3 className="text-xl font-bold mb-6 font-display">Quote Summary</h3>

              {quoteMutation.data ? (
                <div className="space-y-6 flex-grow animate-in fade-in zoom-in duration-300">
                  <div className="pb-6 border-b border-blue-400/30">
                    <p className="text-blue-200 text-sm mb-1 uppercase tracking-wider font-semibold">Estimated Total</p>
                    <p className="text-5xl font-display font-extrabold">${quoteMutation.data.estimatedCost.toFixed(2)}</p>
                  </div>

                  <div className="space-y-3 text-blue-100 text-sm">
                    <div className="flex justify-between">
                      <span>Base Fare ({quoteMutation.data.breakdown.serviceType})</span>
                      <span className="font-medium text-white">${quoteMutation.data.baseFare.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Mileage Fee ({quoteMutation.data.breakdown.distanceMiles} mi)</span>
                      <span className="font-medium text-white">${quoteMutation.data.distanceFee.toFixed(2)}</span>
                    </div>
                    {quoteMutation.data.breakdown.roundTrip && (
                      <div className="flex justify-between text-green-300">
                        <span>Round Trip Addition</span>
                        <span className="font-medium">${quoteMutation.data.roundTripFee.toFixed(2)}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-auto">
                    <Link 
                      href={`/book?service=${formData.serviceType}&dist=${formData.distanceMiles}&rt=${formData.roundTrip}`} 
                      className="block w-full text-center py-3 bg-white text-primary rounded-xl font-bold shadow-lg hover:bg-blue-50 transition-colors"
                    >
                      Book This Ride
                    </Link>
                    <p className="text-xs text-blue-200 mt-4 text-center">
                      *This is an estimate. Final cost may vary based on exact routing, tolls, and wait times.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-blue-200 opacity-60">
                  <Calculator className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-center font-medium">Fill out the form to generate your instant quote.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}
