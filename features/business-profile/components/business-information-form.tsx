import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { categories, type FormProps } from "@/types/business";
import { BusinessField } from "@/features/business-profile/components/business-form-field";

type ImageProps = FormProps & { setBusy: (busy: boolean) => void };

// Store only a small, re-encoded thumbnail. Never persist the original upload.
export async function thumbnail(file: File, max: number) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error();
  }
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const ratio = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error();
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.83, 0.6, 0.4]) {
      const data = canvas.toDataURL("image/webp", quality);
      if (data.length <= 120000) return data;
    }
    throw new Error();
  } finally {
    bitmap.close();
  }
}

export function BusinessImages({ profile, update, setBusy }: ImageProps) {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
        {(["logo", "cover"] as const).map(key => (
          <div key={key}>
            <p className="mb-1.5 text-sm font-medium">{key === "logo" ? "Business logo" : "Cover image"}</p>
            <div className="relative">
              <label className="flex h-24 cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-blue-700 hover:border-blue-500 focus-within:ring-2">
                <input type="file" className="sr-only" aria-label={"Upload " + key}
                  accept="image/png,image/jpeg,image/webp" onChange={async event => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    if (!file) return;
                    setBusy(true);
                    try {
                      update({ [key]: await thumbnail(file, key === "logo" ? 180 : 720) });
                    } catch {
                      toast.error("Choose a smaller JPG, PNG or WebP image up to 8 MB.");
                    } finally {
                      setBusy(false);
                    }
                  }} />
                {profile[key] ? (
                  <span className="grid size-full place-items-end bg-center bg-no-repeat p-1"
                    style={{ backgroundImage: 'url("' + profile[key] + '")', backgroundSize: key === "logo" ? "contain" : "cover" }}>
                    <span className="rounded-md bg-white px-2 py-1 text-xs shadow">Replace</span>
                  </span>
                ) : <><ImagePlus size={20} />Upload {key}</>}
              </label>
              {profile[key] && <button type="button" aria-label={"Remove " + key}
                className="absolute top-1 right-1 rounded-full bg-white p-1 shadow" onClick={() => { if (confirm("Remove this image?")) update({ [key]: "" }); }}><X size={16} /></button>}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">Optional · JPG, PNG or WebP up to 8 MB. Only small previews are saved.</p>
    </div>
  );
}

export function BusinessInformationForm(form: ImageProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <BusinessField form={form} name="name" label="Business name" placeholder="Fresh Mart" />
        <BusinessField form={form} name="category" label="Business category" options={categories} />
      </div>
      <BusinessField form={form} name="description" label="Business description" placeholder="What do you offer your customers?" />
      <div className="grid gap-4 sm:grid-cols-2">
        <BusinessField form={form} name="email" label="Business email" type="email" placeholder="hello@freshmart.com" />
        <BusinessField form={form} name="phone" label="Business phone" type="tel" placeholder="+91 98765 43210" />
        <BusinessField form={form} name="alternate" label="Alternative phone" type="tel" optional />
      </div>
      <BusinessImages {...form} />
    </div>
  );
}
