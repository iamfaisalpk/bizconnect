import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { thumbnail } from "@/features/business-profile/components/business-information-form";
import { inputStyle } from "@/features/business-profile/components/business-form-field";

export const panel = "rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6";
export const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60";
export const secondary = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium text-slate-800 hover:bg-slate-50";
export const grid = "grid gap-4 sm:grid-cols-2";

export function Heading({ title, caption, children }: { title: string; caption: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-1 text-slate-600">{caption}</p>
      </div>
      {children}
    </div>
  );
}

export function TextField({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-1.5 font-medium">
      <span>{label}</span>
      <input className={inputStyle} maxLength={300} {...props} />
    </label>
  );
}

export function Photo({ image, onChange, setBusy }: {
  image: string; onChange: (value: string) => void; setBusy: (busy: boolean) => void;
}) {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {image && <div className="h-20 w-32 rounded-xl bg-cover bg-center" style={{ backgroundImage: 'url("' + image + '")' }} />}
      <label className={secondary + " cursor-pointer focus-within:ring-2"}>
        <ImagePlus size={17} /> {loading ? "Processing…" : image ? "Replace image" : "Add image"}
        <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp"
          onChange={async e => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setBusy(true);
            setLoading(true);
            try { onChange(await thumbnail(file, 720)); }
            catch { toast.error("Use a smaller JPG, PNG or WebP up to 8 MB."); }
            finally { setBusy(false); setLoading(false); }
          }} />
      </label>
      {image && <button type="button" onClick={() => { if (confirm("Remove image?")) onChange(""); }}>Remove image</button>}
    </div>
  );
}

export function Empty({ message }: { message: string }) {
  return <p className={panel + " py-12 text-center text-slate-600"}>{message}</p>;
}

export function EditorButtons({ cancel }: { cancel: () => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button type="submit" className={primary}>Save changes</button>
      <button type="button" className={secondary} onClick={cancel}>Cancel</button>
    </div>
  );
}
