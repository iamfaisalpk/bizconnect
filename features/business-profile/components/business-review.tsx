import { Pencil } from "lucide-react";
import type { BusinessProfile } from "@/types/business";
import { IdentityPreview } from "@/features/business-profile/components/business-branding-form";
import { publicUrl } from "@/features/business-profile/utils/generate-business-slug";

type Group = [string, number, [string, string][]];

export function BusinessReview({ profile: p, edit }: { profile: BusinessProfile; edit: (step: number) => void }) {
  const groups: Group[] = [
    ["Business information", 0, [["Name", p.name], ["Category", p.category], ["Description", p.description]]],
    ["Contact information", 0, [["Email", p.email], ["Phone", p.phone], ["Alternative phone", p.alternate]]],
    ["Business location & hours", 1, [
      ["Address", p.address], ["City", p.city], ["State / Region", p.region], ["Country", p.country],
      ["Postal code", p.postal], ["Google Maps", p.maps], ["Website", p.website], ["WhatsApp", p.whatsapp],
      ...Object.entries(p.hours).map(([day, hours]): [string, string] => [day, hours.open + " – " + hours.close]),
    ]],
    ["Social media links", 2, Object.entries(p.socials)],
    ["Custom links", 2, p.links.map(link => [link.title + " · " + link.icon, link.url])],
    ["Branding & public URL", 3, [["Color", p.color], ["Public URL", publicUrl(p.slug)]]],
  ];
  return (
    <div className="space-y-6">
      <IdentityPreview profile={p} />
      {groups.map(([title, step, rows]) => (
        <section key={title} className="border-b border-slate-200 pb-5 last:border-0">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold">{title}</h3>
            <button type="button" className="flex items-center gap-1 font-medium text-blue-700" aria-label={"Edit " + title} onClick={() => edit(step)}>
              <Pencil size={14} />Edit
            </button>
          </div>
          {!rows.length && <p className="text-slate-500">None added</p>}
          <dl className="space-y-2 wrap-anywhere">
            {rows.filter(([, value]) => value).map(([label, value], index) => (
              <div key={index} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="text-slate-600">{label}</dt><dd className="whitespace-pre-wrap">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
