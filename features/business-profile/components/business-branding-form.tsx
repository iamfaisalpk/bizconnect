import { Store } from "lucide-react";
import type { BusinessProfile, FormProps } from "@/types/business";
import { publicUrl } from "@/features/business-profile/utils/generate-business-slug";
import { BusinessImages } from "@/features/business-profile/components/business-information-form";
import { BusinessField, Field } from "@/features/business-profile/components/business-form-field";

export function IdentityPreview({ profile }: { profile: BusinessProfile }) {
  const { color, cover, logo, name, category, city, slug } = profile;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center">
      <div className="h-24 bg-cover bg-center" style={{ backgroundColor: color, backgroundImage: cover ? 'url("' + cover + '")' : undefined }} />
      <div className="mx-auto -mt-10 grid size-20 place-items-center rounded-2xl border-4 border-white bg-white bg-contain bg-center bg-no-repeat shadow"
        style={{ color, backgroundImage: logo ? 'url("' + logo + '")' : undefined }}>
        {!logo && <Store size={34} />}
      </div>
      <div className="p-5 wrap-anywhere">
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="mt-1 text-slate-600">{category} · {city}</p>
        <p className="mt-3 text-sm text-blue-700">{publicUrl(slug)}</p>
      </div>
    </div>
  );
}

export function BusinessBrandingForm(form: FormProps & { setBusy: (busy: boolean) => void; hideUploads?: boolean }) {
  return (
    <div className="space-y-5">
      {!form.hideUploads && <BusinessImages {...form} />}
      <Field label="Primary brand color" id="color" error={form.errors.color}>
        <div className="flex items-center gap-3">
          <input id="color" type="color" className="h-10 w-14 cursor-pointer" value={form.profile.color}
            onChange={event => form.update({ color: event.target.value })} />
          <span className="font-mono uppercase">{form.profile.color}</span>
        </div>
      </Field>
      <BusinessField form={form} name="slug" label="Public business page slug" placeholder="fresh-mart" />
      <p className="text-slate-600">Live preview · This demo is available in this browser only.</p>
      <IdentityPreview profile={form.profile} />
    </div>
  );
}
