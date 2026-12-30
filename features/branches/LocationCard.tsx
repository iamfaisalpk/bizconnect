import { MapPin, Phone } from "lucide-react";
import { webHost } from "@/features/business-profile/utils/business-validation";
import type { LocationInfo } from "@/types/business";

export function addressOf(place: LocationInfo) {
  return [place.address, place.city, place.region, place.postal, place.country].filter(Boolean).join(", ");
}

export function locationKey(place: LocationInfo) {
  return [place.address, place.city, place.region, place.country].join("").toLowerCase().replace(/[\s,.]/g, "");
}

export function LocationCard({ place, name, image, children }: {
  place: LocationInfo; name: string; image?: string; children?: React.ReactNode;
}) {
  const address = addressOf(place);
  const directions = webHost(place.maps) ? place.maps : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs wrap-anywhere">
      {image && <div role="img" aria-label={name} className="h-40 bg-cover bg-center" style={{ backgroundImage: 'url("' + image + '")' }} />}
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="leading-relaxed text-slate-600">{address}</p>
        <a className="flex items-center gap-2 font-medium" href={"tel:" + place.phone}><Phone size={16} />{place.phone}</a>
        {place.email && <a className="block hover:underline" href={"mailto:" + place.email}>{place.email}</a>}
        {Object.keys(place.hours).length > 0 && (
          <details>
            <summary className="cursor-pointer font-medium">Opening hours</summary>
            {Object.entries(place.hours).map(([day, hours]) => <p key={day} className="mt-1 flex justify-between text-slate-600">{day}<span>{hours.open} – {hours.close}</span></p>)}
          </details>
        )}
        <a className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 font-semibold hover:bg-slate-50" href={directions} target="_blank" rel="noopener noreferrer">
          <MapPin size={16} /> Get Directions
        </a>
        {children}
      </div>
    </article>
  );
}
