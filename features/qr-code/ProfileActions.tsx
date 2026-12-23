import { useRef } from "react";
import { Copy, ExternalLink, Share2 } from "lucide-react";
import { toast } from "sonner";
import { primary, secondary } from "@/components/shared/Management";

export function ProfileActions({ url, share = false }: { url: string; share?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Profile link copied");
    } catch {
      input.current?.select();
      toast.info("Link selected. Use your device’s Copy command.");
    }
  }
  async function shareLink() {
    if (!navigator.share) return copy();
    try { await navigator.share({ title: "Business profile", url }); }
    catch (error) { if (!(error instanceof DOMException && error.name === "AbortError")) await copy(); }
  }

  if (!url) return <p>Profile address unavailable.</p>;
  return (
    <>
      <input ref={input} aria-label="Public profile URL" readOnly value={url} onFocus={e => e.target.select()}
        className="mt-4 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={copy} className={primary + " grow"}><Copy size={16} />Copy Profile Link</button>
        <a href={url} target="_blank" rel="noopener noreferrer" className={secondary + " grow"}>View Public Profile <ExternalLink size={16} /></a>
        {share && <button onClick={shareLink} className={secondary + " grow"}><Share2 size={16} />Share profile</button>}
      </div>
    </>
  );
}
