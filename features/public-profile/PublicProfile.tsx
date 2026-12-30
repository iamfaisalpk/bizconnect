"use client";

import Link from "next/link";
import { decodeSnapshot } from "@/features/qr-code/snapshot";
import { use, useEffect, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone, Store } from "lucide-react";
import { publicSnapshot } from "@/store/useBusinessStore";
import type { BusinessData, BusinessProfile, Platform } from "@/types/business";
import { LocationCard, locationKey } from "@/features/branches/LocationCard";
import { OfferCard } from "@/features/offers/OfferCard";
import { status, useToday } from "@/features/offers/status";
import { customIcons, icons } from "@/features/business-profile/components/social-links-form";
import { webHost } from "@/features/business-profile/utils/business-validation";

function subscribe(refresh: () => void) {
  const events = ["hashchange", "storage", "business-updated", "pageshow", "focus"];
  events.forEach(event => window.addEventListener(event, refresh));
  return () => events.forEach(event => window.removeEventListener(event, refresh));
}

function Socials({ profile }: { profile: BusinessProfile }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(Object.keys(profile.socials) as Platform[]).map(platform => {
        const Icon = icons[platform];
        const url = profile.socials[platform];
        if (!url || !webHost(url) || !Icon) return null;
        return <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={platform} title={platform}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50">
          <Icon size={17} />{platform}
        </a>;
      })}
    </div>
  );
}

function Logo({ profile, small = false }: { profile: BusinessProfile; small?: boolean }) {
  return (
    <div role="img" aria-label={profile.name + " logo"}
      className={`mx-auto grid place-items-center rounded-3xl border-4 border-white bg-white bg-contain bg-center bg-no-repeat shadow-md ${small ? "size-16" : "size-24 sm:size-28"}`}
      style={{ backgroundImage: profile.logo ? 'url("' + profile.logo + '")' : undefined }}>
      {!profile.logo && <Store size={small ? 24 : 42} />}
    </div>
  );
}

function foreground(color: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const value = parseInt(color.slice(i, i + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#000" : "#fff";
}

export default function PublicProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => undefined);
  const shared = hash?.startsWith("#v") ? hash : "";
  const local = useSyncExternalStore(subscribe, () => shared ? null : publicSnapshot(slug), () => undefined);
  const [decoded, setDecoded] = useState<{ hash: string; slug: string; raw: string | null }>();
  useEffect(() => {
    if (!shared) return;
    let active = true;
    decodeSnapshot(shared, slug).catch(() => null).then(raw => {
      if (active) setDecoded({ hash: shared, slug, raw });
    });
    return () => { active = false; };
  }, [shared, slug]);
  const raw = shared ? decoded?.hash === shared && decoded.slug === slug ? decoded.raw : undefined : local;
  const day = useToday();
  if (shared && raw === null) return <p className="m-auto p-6">Could not read this code. Scan the latest QR in an up-to-date browser.</p>;
  if (raw === undefined) return <p className="m-auto" role="status">Loading business…</p>;
  if (!raw) return (
    <main className="grid min-h-dvh place-content-center bg-white p-6 text-center font-sans text-slate-900">
      <Store className="mx-auto mb-5 text-blue-600" size={40} />
      <h1 className="text-3xl font-bold tracking-tight">Business not found</h1>
      <p className="mt-3 max-w-sm text-slate-600">This page may be hidden or have a new address.</p>
      <Link className="mt-6 font-semibold text-blue-700" href="/">Visit BizConnect</Link>
    </main>
  );

  const { profile: p, offers, branches } = JSON.parse(raw) as Pick<BusinessData, "profile" | "offers" | "branches">;
  const live = offers.filter(item => status(item, day) === "Published");
  const locations = branches.filter(item => locationKey(item) !== locationKey(p));
  const links = p.links.filter(link => link.title.trim() && webHost(link.url));
  const accent = { backgroundColor: p.color, color: foreground(p.color) };
  const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 px-5 text-sm font-semibold hover:shadow-sm";
  const heading = "mb-5 text-2xl font-bold tracking-tight sm:text-3xl";

  return (
    <main className="min-h-dvh bg-white font-sans text-slate-900 scheme-light wrap-anywhere">
      {shared && <p className="bg-slate-100 p-2 text-center text-sm">Test profile · Unverified copy from a shared link</p>}
      <header className="pb-10 text-center">
        <div className="relative h-44 overflow-hidden bg-cover bg-center sm:h-66 lg:h-76"
          style={{ backgroundColor: p.color, backgroundImage: p.cover ? 'url("' + p.cover + '")' : undefined }}>
          {!p.cover && <svg aria-hidden="true" className="size-full" viewBox="0 0 1000 220" preserveAspectRatio="none">
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} stroke={accent.color} opacity=".18" fill="none"
                d={`M-20 ${10 + 9*i} Q200 ${230 + i*6} 500 ${110 + i*6} T1020 ${40 + i*11}`} />
            ))}
          </svg>}
        </div>
        <div className="relative mx-auto -mt-12 max-w-3xl space-y-4 px-5 sm:-mt-14">
          <Logo profile={p} />
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-slate-600">
            {p.category} <span aria-hidden="true">·</span><MapPin size={15} />{p.city}
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{p.name}</h1>
          <p className="mx-auto max-w-xl whitespace-pre-wrap leading-relaxed text-slate-600 sm:text-lg">{p.description}</p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <a className={action} style={accent} href={"tel:" + p.phone}><Phone size={17} />Call Now</a>
            {p.email && <a className={action} href={"mailto:" + p.email}><Mail size={17} />Email Us</a>}
            {p.whatsapp && <a className={action} href={"https://wa.me/" + p.whatsapp.replace(/\D/g, "")} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />WhatsApp</a>}
            {webHost(p.website) && <a className={action} href={p.website} target="_blank" rel="noopener noreferrer"><Globe size={17} />Visit Website</a>}
          </div>
          <Socials profile={p} />
        </div>
      </header>
      <nav aria-label="Explore business" className="sticky top-0 z-10 flex justify-center gap-6 border-y border-slate-200 bg-white px-3 py-4 text-sm font-semibold shadow-xs">
        {["Offers", "Locations", ...(links.length ? ["Links"] : [])].map(label => (
          <button type="button" key={label} onClick={() => document.getElementById(label.toLowerCase())?.scrollIntoView()}>
            {label}
          </button>
        ))}
      </nav>
      <div className="mx-auto max-w-5xl space-y-12 px-5 py-10 sm:px-8">
        <section id="offers" className="scroll-mt-20">
          <h2 className={heading}>Current offers</h2>
          {live.length ? <div className="grid items-start gap-5 md:grid-cols-2">
            {live.map(offer => <OfferCard key={offer.id} offer={offer} />)}
          </div> : <p className="rounded-xl bg-slate-50 p-6 text-slate-600">No promotions right now. Check back for new offers.</p>}
        </section>
        <section id="locations" className="scroll-mt-20">
          <h2 className={heading}>Visit us</h2>
          <div className="grid items-start gap-5 md:grid-cols-2">
            <LocationCard name="Main location" place={p} />
            {locations.map(branch => <LocationCard key={branch.id} place={branch} name={branch.name} image={branch.image} />)}
          </div>
        </section>
        {!!links.length && <section id="links" className="scroll-mt-20">
          <h2 className={heading}>Useful links</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {links.map((link, i) => {
              const Icon = customIcons[link.icon as keyof typeof customIcons] ?? Globe;
              return (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 hover:shadow-sm">
                  <span className="rounded-xl p-3" style={accent}><Icon size={20} /></span>
                  <span className="min-w-0"><strong>{link.title}</strong>
                    {link.description && <span className="mt-1 block text-sm text-slate-600">{link.description}</span>}
                  </span>
                  <ArrowUpRight className="ml-auto shrink-0" size={19} />
                </a>
              );
            })}
          </div>
        </section>}
      </div>
      <footer className="space-y-5 bg-slate-50 px-5 py-10 text-center text-sm" style={{ borderTop: "4px solid " + p.color }}>
        <Logo profile={p} small />
        <strong className="block text-xl">{p.name}</strong>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={"tel:" + p.phone}>{p.phone}</a>
          {p.alternate && <a href={"tel:" + p.alternate}>{p.alternate}</a>}
          {p.email && <a href={"mailto:" + p.email}>{p.email}</a>}
        </div>
        <Socials profile={p} />
        <div className="flex flex-wrap justify-center gap-4">
          {links.map((link, i) => <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="underline">{link.title}</a>)}
        </div>
        <p className="text-slate-600">© {day.slice(0, 4)} {p.name}</p>
      </footer>
    </main>
  );
}
