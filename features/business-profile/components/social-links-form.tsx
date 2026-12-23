import {
  AtSign, BriefcaseBusiness, CalendarDays, Camera, CirclePlay, Globe, Link2, MapPin,
  MessageCircle, Music, Pin, Plus, Send, ShoppingBag, Store, Trash2, Utensils, Users, X,
} from "lucide-react";
import { platforms, type FormProps, type Platform, type CustomLink } from "@/types/business";
import { Field, inputStyle } from "@/features/business-profile/components/business-form-field";

export const icons = {
  Instagram: Camera, Facebook: Users, WhatsApp: MessageCircle, YouTube: CirclePlay,
  "X / Twitter": X, LinkedIn: BriefcaseBusiness, TikTok: Music, Pinterest: Pin,
  Telegram: Send, "Google Business Profile": MapPin,
};

export const customIcons = { Link: Link2, Store: ShoppingBag, Menu: Utensils, Booking: CalendarDays, Portfolio: Store, Website: Globe };

export function SocialLinksForm({ profile: { socials, links }, update, errors }: FormProps) {
  function edit(index: number, patch: Partial<CustomLink>) {
    update({ links: links.map((link, i) => i === index ? { ...link, ...patch } : link) });
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {platforms.map(platform => {
          const Icon = icons[platform];
          return (
            <button key={platform} type="button" disabled={platform in socials}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 font-medium hover:border-blue-400 disabled:bg-blue-50 disabled:text-blue-700"
              onClick={() => update({ socials: { ...socials, [platform]: "" } })}>
              <Icon size={17} />{platform}
            </button>
          );
        })}
      </div>
      {(Object.keys(socials) as Platform[]).map(platform => (
        <Field key={platform} label={platform} id={"social-" + platforms.indexOf(platform)} error={errors[platform]}>
          <div className="flex gap-2">
            <input type="url" id={"social-" + platforms.indexOf(platform)} className={inputStyle} value={socials[platform]}
              aria-invalid={!!errors[platform]} placeholder="https://" maxLength={500}
              onChange={event => update({ socials: { ...socials, [platform]: event.target.value } })} />
            <button type="button" aria-label={"Remove " + platform} className="p-2 text-slate-500 hover:text-red-600"
              onClick={() => {
                if (!confirm("Remove " + platform + "?")) return;
                const next = { ...socials };
                delete next[platform];
                update({ socials: next });
              }}><Trash2 size={18} /></button>
          </div>
        </Field>
      ))}
      <div className="space-y-4 border-t border-slate-200 pt-5">
        <h3 className="text-base font-semibold">Custom links</h3>
        <p className="text-slate-600">Share a menu, booking page, online store or portfolio.</p>
        {links.map((link, i) => {
          const Icon = customIcons[link.icon as keyof typeof customIcons] ?? AtSign;
          return (
            <div key={i} className="space-y-3 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="flex gap-2 font-medium"><Icon size={18} />Custom link {i + 1}</span>
                <button type="button" aria-label={"Remove custom link " + (i + 1)}
                  onClick={() => { if (confirm("Remove this link?")) update({ links: links.filter((_, index) => index !== i) }); }}><Trash2 size={18} /></button>
              </div>
              {i > 0 && <button type="button" className="text-blue-700" onClick={() => {
                const next = [...links];
                next.splice(i, 1);
                next.splice(i - 1, 0, link);
                update({ links: next });
              }}>Move up</button>}
              <div className="grid gap-3 sm:grid-cols-2">
                <Field id={"title" + i} label="Link title" error={errors["title" + i]}>
                  <input id={"title" + i} className={inputStyle} value={link.title} maxLength={70}
                    aria-invalid={!!errors["title" + i]} onChange={e => edit(i, { title: e.target.value })} />
                </Field>
                <Field id={"icon" + i} label="Icon" optional>
                  <select id={"icon" + i} className={inputStyle} value={link.icon} onChange={e => edit(i, { icon: e.target.value })}>
                    {Object.keys(customIcons).map(icon => <option key={icon}>{icon}</option>)}
                  </select>
                </Field>
              </div>
              <Field id={"description" + i} label="Description" optional>
                <input id={"description" + i} className={inputStyle} value={link.description ?? ""} maxLength={160}
                  onChange={e => edit(i, { description: e.target.value })} />
              </Field>
              <Field id={"url" + i} label="Link URL" error={errors["url" + i]}>
                <input id={"url" + i} className={inputStyle} value={link.url} maxLength={500} type="url" placeholder="https://"
                  aria-invalid={!!errors["url" + i]} onChange={e => edit(i, { url: e.target.value })} />
              </Field>
            </div>
          );
        })}
        <button type="button" className="inline-flex items-center gap-2 font-semibold text-blue-700"
          onClick={() => update({ links: [...links, { title: "", url: "", icon: "Link" }] })}>
          <Plus size={18} /> Add Custom Link
        </button>
      </div>
    </div>
  );
}
