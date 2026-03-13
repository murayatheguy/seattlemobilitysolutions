import { useEffect, useRef } from "react";

const API_KEY = import.meta.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;

let scriptPromise: Promise<void> | null = null;

function loadPlacesScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  if (typeof window !== "undefined" && (window as any).google?.maps?.places) {
    return (scriptPromise = Promise.resolve());
  }
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places&loading=async`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  });
  return scriptPromise;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export function AddressAutocomplete({ value, onChange, placeholder = "Start typing an address…", required, className }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const listenerRef = useRef<google.maps.MapsEventListener | null>(null);

  useEffect(() => {
    if (!API_KEY || !inputRef.current) return;

    loadPlacesScript()
      .then(() => {
        if (!inputRef.current || autocompleteRef.current) return;

        autocompleteRef.current = new google.maps.places.Autocomplete(inputRef.current, {
          componentRestrictions: { country: "us" },
          bounds: new google.maps.LatLngBounds(
            new google.maps.LatLng(45.5, -124.8),
            new google.maps.LatLng(49.0, -116.9)
          ),
          strictBounds: false,
          types: ["address"],
          fields: ["formatted_address"],
        });

        listenerRef.current = autocompleteRef.current.addListener("place_changed", () => {
          const place = autocompleteRef.current!.getPlace();
          if (place.formatted_address) {
            onChange(place.formatted_address);
          }
        });
      })
      .catch(() => {});

    return () => {
      if (listenerRef.current) {
        listenerRef.current.remove();
      }
    };
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      required={required}
      className={className}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      autoComplete="off"
    />
  );
}
