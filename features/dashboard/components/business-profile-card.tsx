import { ProfileActions } from "@/features/qr-code/ProfileActions";
import { useBusinessStore } from "@/store/useBusinessStore";
import { Store } from "lucide-react";

import type { BusinessProfile } from "@/types/business";
import { useShareLink } from "@/features/qr-code/useShareLink";

export function BusinessLogo({ profile, large = false }: { profile: BusinessProfile; large?: boolean }) {
  return (
    <span role="img" aria-label={profile.name + " logo"}
      className={`grid shrink-0 place-items-center rounded-2xl border-4 border-white bg-white bg-contain bg-center bg-no-repeat shadow-sm ring-1 ring-slate-200/60 ${large ? "size-17" : "size-12"}`}
      style={{ color: profile.color, backgroundImage: profile.logo ? 'url("' + profile.logo + '")' : undefined }}>
      {!profile.logo && <Store size={large ? 30 : 22} />}
    </span>
  );
}

export function BusinessProfileCard({ profile }: { profile: BusinessProfile }) {
  const visible = useBusinessStore(state => state.visible);
  const link = useShareLink();

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="relative h-24 overflow-hidden bg-cover bg-center"
        style={{ backgroundColor: profile.color, backgroundImage: profile.cover ? 'url("' + profile.cover + '")' : undefined }}>
        {!profile.cover && (
          <svg aria-hidden="true" viewBox="0 0 600 100" preserveAspectRatio="none" className="absolute inset-0 size-full text-white">
            <path fill="currentColor" opacity=".09" d="M0 58 Q140 -12 310 67 T600 22V100H0Z" />
            <path fill="currentColor" opacity=".13" d="M180 100 Q350 90 435 30 T600 0V100Z" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d={`M245 ${110 + i * 7} Q400 ${32 + i * 7} 455 ${45 + i * 6} T630 ${-55 + i * 8}`} stroke="currentColor" opacity=".25" fill="none" />
            ))}
          </svg>
        )}
        <h2 className="absolute top-4 left-5 rounded-lg bg-slate-950/65 px-3 py-1.5 text-sm font-medium text-white">Public business profile</h2>
      </div>
      <div className="relative -mt-6 px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex items-end justify-between gap-2">
          <BusinessLogo profile={profile} large />
          <span className="mb-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{visible ? "Public demo" : "Hidden"}</span>
        </div>
        <h3 className="mt-3 truncate text-xl font-semibold tracking-tight">{profile.name}</h3>
        <p className="mt-0.5 truncate text-slate-600">{profile.category} · {profile.city}</p>
        {visible ? <>
          <p className="mt-4 text-sm text-slate-600">Test link without images. Shared copies cannot be updated or revoked. {link?.note}</p>
          {link?.url && <ProfileActions url={link.url} />}
        </>
          : <p className="mt-4">Enable public visibility in Settings to share your link.</p>}
      </div>
    </section>
  );
}
