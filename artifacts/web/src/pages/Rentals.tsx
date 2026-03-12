import { SEO } from "@/components/SEO";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useListRentals } from "@workspace/api-client-react";
import { Package, CheckCircle2, XCircle, Info } from "lucide-react";

export default function Rentals() {
  const { data: rentals, isLoading, error } = useListRentals();

  return (
    <PageWrapper className="bg-gray-50/50">
      <SEO title="Equipment Rentals" description="Browse our catalog of mobility equipment available for daily, weekly, or monthly rental." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Equipment Rentals</h1>
          <p className="text-lg text-muted-foreground">
            In addition to transportation, we offer high-quality medical and mobility equipment rentals delivered right to your door.
          </p>
        </div>

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-border animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-xl mb-4" />
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-6" />
                <div className="h-20 bg-gray-200 rounded mb-6" />
                <div className="flex justify-between">
                  <div className="h-8 bg-gray-200 rounded w-1/3" />
                  <div className="h-8 bg-gray-200 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-8 rounded-2xl text-center border border-red-200">
            <Info className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Failed to load equipment</h3>
            <p>Please try refreshing the page or contact us if the problem persists.</p>
          </div>
        )}

        {rentals && rentals.length === 0 && (
          <div className="bg-white p-16 rounded-2xl shadow-sm border border-border text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-2">No Equipment Available</h3>
            <p className="text-muted-foreground">We are currently updating our rental inventory. Check back soon.</p>
          </div>
        )}

        {rentals && rentals.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentals.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-6 shadow-lg shadow-black/5 border border-border/50 flex flex-col hover:shadow-xl transition-all duration-300">
                
                {/* Image Placeholder if imageUrl missing */}
                <div className="w-full h-56 bg-gray-100 rounded-xl mb-6 flex items-center justify-center overflow-hidden border">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <Package className="w-16 h-16 text-gray-300" />
                  )}
                </div>

                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">{item.name}</h3>
                  <span className="px-2.5 py-1 bg-secondary text-primary text-xs font-bold rounded-md uppercase tracking-wider">
                    {item.category.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {item.description}
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-6 border">
                  <div className="flex justify-between items-center text-sm font-medium mb-2 border-b pb-2">
                    <span className="text-muted-foreground">Daily</span>
                    <span className="text-foreground">${item.dailyRate}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium mb-2 border-b pb-2">
                    <span className="text-muted-foreground">Weekly</span>
                    <span className="text-foreground">${item.weeklyRate}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-muted-foreground">Monthly</span>
                    <span className="text-foreground">${item.monthlyRate}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  {item.available ? (
                    <div className="flex items-center text-green-600 font-medium text-sm">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Available Now
                    </div>
                  ) : (
                    <div className="flex items-center text-red-500 font-medium text-sm">
                      <XCircle className="w-4 h-4 mr-1" /> Out of Stock
                    </div>
                  )}

                  <button 
                    disabled={!item.available}
                    className="btn-primary py-2 px-4 text-sm"
                    onClick={() => alert("Please contact us to arrange this rental.")}
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
