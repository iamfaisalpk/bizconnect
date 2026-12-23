import { ArrowUpRight, Tag } from "lucide-react";
import type { Offer } from "@/types/business";
import { webHost } from "@/features/business-profile/utils/business-validation";

export function OfferCard({ offer, children }: { offer: Offer; children?: React.ReactNode }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs wrap-anywhere">
      {offer.image && <div role="img" aria-label={offer.title} className="aspect-[2/1] bg-cover bg-center" style={{ backgroundImage: 'url("' + offer.image + '")' }} />}
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <span className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800">
          <Tag size={16} />{offer.discount}{offer.type === "Percentage" ? "%" : ""} off
        </span>
        <h3 className="text-xl font-semibold tracking-tight">{offer.title}</h3>
        <p className="whitespace-pre-wrap text-slate-600">{offer.description}</p>
        {(offer.original || offer.price) && <p className="flex flex-wrap gap-3">
          {offer.original && <span className="text-slate-500">Original <s>{offer.original}</s></span>}
          {offer.price && <strong>Offer price {offer.price}</strong>}
        </p>}
        <p className="mt-auto text-xs text-slate-600">{offer.start} – {offer.end}</p>
        {offer.terms && <details><summary className="cursor-pointer font-medium">Terms and conditions</summary><p className="mt-2">{offer.terms}</p></details>}
        {webHost(offer.url) && <a href={offer.url} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white">
          {offer.cta || "View offer"}<ArrowUpRight size={16} />
        </a>}
      </div>
      {children}
    </article>
  );
}
