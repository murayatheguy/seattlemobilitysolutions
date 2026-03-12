import { useEffect } from "react";
import { SEO } from "@/components/SEO";
import { RevealWrapper } from "@/components/RevealWrapper";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { useListRentals } from "@workspace/api-client-react";
import { CheckCircle2, XCircle, PackageOpen, AlertCircle } from "lucide-react";

export default function Rentals() {
  useEffect(() => {
    document.title = 'Equipment Rentals | Seattle Mobility Solutions';
  }, []);

  const { data: rentals, isLoading, error } = useListRentals();

  // Fallback data if API fails to show design
  const fallbackRentals = [
    { id: 1, name: "Premium Mobility Scooter", category: "scooter", description: "4-wheel heavy-duty mobility scooter with long-lasting battery.", dailyRate: 45, weeklyRate: 150, monthlyRate: 400, available: true },
    { id: 2, name: "Standard Manual Wheelchair", category: "wheelchair", description: "Lightweight folding wheelchair with swing-away footrests.", dailyRate: 15, weeklyRate: 50, monthlyRate: 120, available: true },
    { id: 3, name: "Heavy Duty Hospital Bed", category: "bed", description: "Fully electric hospital bed with therapeutic mattress.", dailyRate: 0, weeklyRate: 200, monthlyRate: 500, available: true },
    { id: 4, name: "Oxygen Concentrator", category: "respiratory", description: "5-liter continuous flow oxygen concentrator.", dailyRate: 30, weeklyRate: 100, monthlyRate: 250, available: false },
    { id: 5, name: "Hoyer Lift", category: "transfer", description: "Hydraulic patient lift, slings included.", dailyRate: 25, weeklyRate: 85, monthlyRate: 200, available: true },
    { id: 6, name: "Rollator Walker", category: "walker", description: "4-wheel walker with seat and brakes.", dailyRate: 10, weeklyRate: 30, monthlyRate: 80, available: true }
  ];

  const displayRentals = rentals && rentals.length > 0 ? rentals : fallbackRentals;

  return (
    <div className="flex flex-col min-h-screen pt-[72px] bg-off">
      <Nav />
      <SEO title="Equipment Rentals" description="Medical and mobility equipment rentals available with free delivery in the Seattle area." />

      <section className="bg-mist py-20 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 bg-yellow/20 text-yellow-700 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-yellow/30">
              <PackageOpen className="w-4 h-4" /> Free Delivery Available
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-6">Mobility Equipment Rentals</h1>
            <p className="text-xl text-brand-text font-medium max-w-2xl mx-auto">
              High-quality, sanitized medical equipment delivered directly to your home or facility.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {isLoading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-brand-border animate-pulse">
                  <div className="w-full h-48 bg-mist rounded-2xl mb-6" />
                  <div className="h-6 bg-brand-border rounded w-3/4 mb-3" />
                  <div className="h-4 bg-brand-border rounded w-1/4 mb-6" />
                  <div className="h-20 bg-mist rounded-xl mb-6" />
                  <div className="h-12 bg-brand-border rounded-full w-full" />
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-8 rounded-2xl text-center border border-red-200 mb-8 max-w-2xl mx-auto">
              <AlertCircle className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Live inventory unavailable</h3>
              <p>Showing catalog examples below. Please contact us to confirm availability.</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayRentals.map((item: any) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 shadow-md shadow-navy/5 border border-brand-border flex flex-col hover:-translate-y-1 transition-transform duration-300">
                
                <div className="w-full h-48 bg-mist rounded-2xl mb-6 flex items-center justify-center overflow-hidden border border-brand-border/50 relative">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                  ) : (
                    <PackageOpen className="w-16 h-16 text-teal/20" />
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 bg-white text-teal font-bold text-xs rounded-full shadow-sm border border-brand-border uppercase tracking-wider">
                      {item.category.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-navy mb-3">{item.name}</h3>
                  <p className="text-text-light font-medium text-sm mb-6 flex-grow">
                    {item.description}
                  </p>

                  <div className="bg-off rounded-2xl p-4 mb-6 border border-brand-border">
                    <div className="flex justify-between items-center text-sm font-bold mb-3 border-b border-brand-border pb-3">
                      <span className="text-text-light">Daily Rate</span>
                      <span className="text-navy">${item.dailyRate > 0 ? item.dailyRate : '--'}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold mb-3 border-b border-brand-border pb-3">
                      <span className="text-text-light">Weekly Rate</span>
                      <span className="text-navy">${item.weeklyRate}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-text-light">Monthly Rate</span>
                      <span className="text-teal-dark text-lg">${item.monthlyRate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  {item.available ? (
                    <div className="flex items-center text-teal-dark font-bold text-sm bg-teal-light px-3 py-1.5 rounded-full border border-teal/20">
                      <CheckCircle2 className="w-4 h-4 mr-1.5" /> In Stock
                    </div>
                  ) : (
                    <div className="flex items-center text-orange-600 font-bold text-sm bg-orange/10 px-3 py-1.5 rounded-full border border-orange/20">
                      <XCircle className="w-4 h-4 mr-1.5" /> Unavailable
                    </div>
                  )}

                  <a 
                    href="tel:4255985404"
                    className={`btn-primary py-2 px-5 text-sm ${!item.available ? 'opacity-50 pointer-events-none' : ''}`}
                    onClick={(e) => {
                      if(!item.available) e.preventDefault();
                    }}
                  >
                    Call to Reserve
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-navy text-white rounded-3xl p-8 md:p-12 text-center shadow-xl">
            <h3 className="text-2xl font-display font-bold mb-4">Don't see what you need?</h3>
            <p className="text-teal-light font-medium mb-8">Our inventory is constantly updating. Call us to request specific equipment.</p>
            <a href="tel:4255985404" className="btn-primary bg-teal hover:bg-teal-light hover:text-teal-dark text-lg px-8">
              Call (425) 598-5404
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
