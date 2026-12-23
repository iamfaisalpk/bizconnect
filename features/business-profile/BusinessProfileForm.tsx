"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Heading, panel, primary, secondary } from "@/components/shared/Management";
import { useBusinessStore, takenSlugs } from "@/store/useBusinessStore";
import { useAuthStore } from "@/store/useAuthStore";
import { BusinessInformationForm } from "@/features/business-profile/components/business-information-form";
import { ContactLocationForm } from "@/features/business-profile/components/contact-location-form";
import { BusinessBrandingForm } from "@/features/business-profile/components/business-branding-form";
import { SocialLinksForm } from "@/features/business-profile/components/social-links-form";
import { validateStep } from "@/features/business-profile/utils/business-validation";
import type { BusinessProfile } from "@/types/business";

const sections = [
  ["Business information", BusinessInformationForm],
  ["Location & contact", ContactLocationForm],
  ["Social media & custom links", SocialLinksForm],
  ["Branding & public URL", BusinessBrandingForm],
] as const;

type Mode = "profile" | "settings" | "links";

export default function ProfileEditor({ mode }: { mode: Mode }) {
  const revision = useBusinessStore(state => state.profileRevision);
  return <Editor key={revision} mode={mode} />;
}

function Editor({ mode }: { mode: Mode }) {
  const saved = useBusinessStore();
  const user = useAuthStore(state => state.user);
  const [profile, setProfile] = useState(saved.profile);
  const [visible, setVisible] = useState(saved.visible);
  const [showHours, setShowHours] = useState(saved.showHours);
  const [showEmail, setShowEmail] = useState(saved.showEmail);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const settings = mode === "settings";
  const links = mode === "links";
  const title = settings ? "Settings" : links ? "Social & Links" : "My Business Profile";

  function update(changes: Partial<BusinessProfile>) {
    setProfile(current => ({ ...current, ...changes }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!saved.owner || busy) return;
    const taken = takenSlugs(saved.owner);
    const issues = Object.assign({}, ...sections.map((_, i) => validateStep(profile, i, taken)));
    setErrors(issues);
    if (Object.keys(issues).length) {
      toast.error("Check the highlighted fields.");
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (profile.slug !== saved.profile.slug && !confirm("Changing this address stops the old link and printed QR codes from working. Continue?")) return;
    if (!visible && saved.visible && !confirm("Hide this business from public visitors?")) return;
    if (saved.commit({ profile, visible, showEmail, showHours })) {
      window.scrollTo(0, 0);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-4xl space-y-5">
      <Heading title={title} caption={settings ? "Manage your account and public display." : "Save changes to update your public website."} />
      {settings && (
        <section className={panel + " space-y-4"}>
          <h2 className="text-lg font-semibold">Account</h2>
          <p className="wrap-anywhere">{user?.name} · {user?.email}</p>
          <h2 className="text-lg font-semibold">Display preferences</h2>
          {([["Public profile visible", visible, setVisible], ["Show opening hours", showHours, setShowHours],
            ["Show email addresses", showEmail, setShowEmail]] as const).map(([label, checked, change]) => (
            <label key={label} className="flex items-center gap-3">
              <input className="size-4 accent-blue-600" type="checkbox" checked={checked} onChange={e => change(e.target.checked)} />{label}
            </label>
          ))}
        </section>
      )}
      {sections.map(([label, Section], index) => {
        if ((links && index !== 2) || (settings && index !== 3)) return null;
        return (
          <fieldset key={label} disabled={busy} className={panel + " min-w-0"}>
            <h2 className="mb-5 text-lg font-semibold">{label}</h2>
            <Section profile={profile} update={update} errors={errors} setBusy={setBusy} hideUploads={!settings} />
          </fieldset>
        );
      })}
      <div className="sticky bottom-0 z-10 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <button className={primary} disabled={busy}>{busy ? "Processing…" : "Save changes"}</button>
        <button type="button" disabled={busy} className={secondary} onClick={() => {
          if (!confirm("Discard unsaved changes?")) return;
          setProfile(saved.profile);
          setVisible(saved.visible);
          setShowHours(saved.showHours);
          setShowEmail(saved.showEmail);
          setErrors({});
        }}>Discard changes</button>
      </div>
      
    </form>
  );
}



