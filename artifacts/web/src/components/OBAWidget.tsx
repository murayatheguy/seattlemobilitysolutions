import { useState, useEffect } from "react";
import { Clock, MapPin, Search, Loader2, AlertCircle } from "lucide-react";

export function OBAWidget() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stops, setStops] = useState<any[]>([]);
  const apiKey = (import.meta.env.NEXT_PUBLIC_OBA_API_KEY || import.meta.env.VITE_OBA_API_KEY)?.trim();

  const handleSearch = async (queryAddress: string) => {
    if (!apiKey) {
      setError("OBA API key not configured — add NEXT_PUBLIC_OBA_API_KEY to your environment.");
      return;
    }
    if (!queryAddress.trim()) return;

    setLoading(true);
    setError(null);
    setStops([]);

    try {
      // 1. Geocode
      const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(queryAddress + ', Washington State')}&limit=1`);
      const geoData = await geoRes.json();
      if (!geoData || geoData.length === 0) {
        throw new Error("Could not find that address.");
      }

      const { lat, lon } = geoData[0];
      fetchStopsNear(lat, lon);
    } catch (err: any) {
      setError(err.message || "Failed to search location.");
      setLoading(false);
    }
  };

  const handleMyLocation = () => {
    if (!apiKey) {
      setError("OBA API key not configured — add NEXT_PUBLIC_OBA_API_KEY to your environment.");
      return;
    }
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError(null);
    setStops([]);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchStopsNear(position.coords.latitude, position.coords.longitude);
      },
      () => {
        setError("Unable to retrieve your location.");
        setLoading(false);
      }
    );
  };

  const fetchStopsNear = async (lat: string | number, lon: string | number) => {
    try {
      const stopsRes = await fetch(`https://api.pugetsound.onebusaway.org/api/where/stops-for-location.json?lat=${lat}&lon=${lon}&radius=400&key=${apiKey}`);
      const stopsData = await stopsRes.json();

      if (!stopsData?.data?.list || stopsData.data.list.length === 0) {
        throw new Error("No transit stops found nearby.");
      }

      const topStops = stopsData.data.list.slice(0, 4);
      
      const stopsWithArrivals = await Promise.all(topStops.map(async (stop: any) => {
        const arrRes = await fetch(`https://api.pugetsound.onebusaway.org/api/where/arrivals-and-departures-for-stop/${stop.id}.json?minutesBefore=0&minutesAfter=60&key=${apiKey}`);
        const arrData = await arrRes.json();
        
        const arrivals = (arrData?.data?.entry?.arrivalsAndDepartures || [])
          .slice(0, 4)
          .map((arr: any) => {
            const time = arr.predictedArrivalTime > 0 ? arr.predictedArrivalTime : arr.scheduledArrivalTime;
            const minutes = Math.max(0, Math.floor((time - Date.now()) / 60000));
            return {
              route: arr.routeShortName,
              headsign: arr.tripHeadsign,
              minutes,
              isPredicted: arr.predictedArrivalTime > 0
            };
          });

        // calculate distance roughly
        const r = 3959; // miles
        const dLat = (stop.lat - Number(lat)) * Math.PI / 180;
        const dLon = (stop.lon - Number(lon)) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(Number(lat) * Math.PI / 180) * Math.cos(stop.lat * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const dMiles = r * c;
        const distanceFeet = Math.round(dMiles * 5280);

        return {
          ...stop,
          distanceFeet,
          arrivals
        };
      }));

      setStops(stopsWithArrivals.sort((a,b) => a.distanceFeet - b.distanceFeet));
    } catch (err: any) {
      setError(err.message || "Failed to fetch transit data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-brand-border overflow-hidden">
      <div className="bg-navy p-4 text-white flex items-center gap-3">
        <Clock className="w-6 h-6 text-teal" />
        <div>
          <h4 className="font-bold text-lg leading-tight">OneBusAway — Live Arrivals</h4>
          <p className="text-white/70 text-xs">Real-time transit tracking</p>
        </div>
      </div>
      
      <div className="p-5 border-b border-brand-border bg-off">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            className="flex-grow px-4 py-2.5 rounded-xl border-2 border-brand-border focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/10"
            placeholder="Enter address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(address)}
          />
          <div className="flex gap-2">
            <button
              onClick={handleMyLocation}
              className="px-4 py-2.5 bg-mist text-ink font-bold rounded-xl border border-brand-border hover:bg-brand-border transition-colors flex items-center justify-center"
              title="Use my location"
            >
              <MapPin className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleSearch(address)}
              className="px-6 py-2.5 bg-teal text-white font-bold rounded-xl hover:bg-teal-dark transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 min-h-[160px] bg-white relative">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-10">
            <Loader2 className="w-8 h-8 text-teal animate-spin mb-2" />
            <p className="text-sm font-medium text-text-light">Finding nearby stops...</p>
          </div>
        ) : null}

        {error && !loading && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3 border border-red-200">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="font-medium text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && stops.length === 0 && (
          <div className="text-center py-10">
            <MapPin className="w-12 h-12 text-border-mid mx-auto mb-3" />
            <p className="text-text-light font-medium">Enter an address or tap 'My Location'</p>
          </div>
        )}

        {!loading && stops.length > 0 && (
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
            {stops.map((stop) => (
              <div key={stop.id} className="bg-off rounded-xl p-4 border border-brand-border">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h5 className="font-bold text-ink text-sm">{stop.name}</h5>
                    <p className="text-xs text-text-light font-medium flex items-center gap-1">
                      {stop.direction ? `${stop.direction} bound · ` : ''} 
                      {stop.distanceFeet} ft away
                    </p>
                  </div>
                </div>
                
                {stop.arrivals.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {stop.arrivals.map((arr: any, i: number) => (
                      <div 
                        key={i} 
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 border ${
                          arr.minutes < 10 
                            ? 'bg-orange/10 text-orange-600 border-orange/20' 
                            : 'bg-white text-ink border-brand-border'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${arr.minutes < 10 ? 'bg-orange animate-pulse' : 'bg-teal'}`} />
                        <span>Route {arr.route}</span>
                        <span className="opacity-50">|</span>
                        <span>{arr.minutes} min</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-text-light italic">No upcoming arrivals in the next hour.</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-mist p-3 text-center border-t border-brand-border">
        <p className="text-xs font-medium text-text-light">Powered by OneBusAway · King & Pierce County</p>
      </div>
    </div>
  );
}
