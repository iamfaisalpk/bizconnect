"use client";

import { useRef } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { Heading, panel, primary, secondary } from "@/components/shared/Management";
import { useBusinessStore } from "@/store/useBusinessStore";
import { ProfileActions } from "@/features/qr-code/ProfileActions";

export default function QRCodePanel() {
  const { profile, visible, shareUrl: url, publish, publishing, publishError } = useBusinessStore();
  const container = useRef<HTMLDivElement>(null);

  async function download(format: "png" | "svg") {
    const svg = container.current?.querySelector("svg");
    if (!svg) return;
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    try {
      const link = document.createElement("a");
      link.download = profile.slug + "-qr." + format;
      link.href = objectUrl;
      if (format === "png") {
        const image = new Image();
        image.src = objectUrl;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1024;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error();
        ctx.drawImage(image, 0, 0, 1024, 1024);
        link.href = canvas.toDataURL("image/png");
      }
      link.click();
      toast.success("Download started");
    } catch { toast.error("Could not export this QR code."); }
    finally { setTimeout(() => URL.revokeObjectURL(objectUrl), 1000); }
  }

  return (
    <div className="space-y-6">
      <Heading title="QR Code" caption="Share one address across your menus, signs and packaging." />
      {publishing ? <p className={panel} role="status">Updating public profile…</p> :
        publishError ? <div className={panel} role="alert">
          <p>{publishError} A previous version may still be online.</p>
          <button className={primary + " mt-4"} onClick={() => publish(true)}>Retry</button>
        </div> :
        !visible ? <p className={panel}>This site is hidden. <Link className="text-blue-700 underline" href="/dashboard/settings">Enable public visibility</Link></p> :
        !url ? <div className={panel}>
          <p>Publish your public business details, offers and active locations so anyone with the QR code can view them. Saved edits will update the page automatically.</p>
          <p className="mt-2">Use this browser to manage the page. Hide it before clearing browser data.</p>
          <button className={primary + " mt-4"} onClick={() => publish(true)}>Publish profile</button>
        </div> :
        <div className={panel + " grid items-center gap-8 xl:grid-cols-[20rem_1fr]"}>
          <div ref={container} className="mx-auto w-full max-w-80 overflow-hidden rounded-xl border border-slate-200">
            <QRCodeSVG value={url} level="M" title={url} marginSize={4} size={1024} className="h-auto w-full" />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-tight wrap-anywhere">{profile.name}</h2>
            <ProfileActions url={url} share />
            <div className="my-6 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
              {(["png",] as const).map(type => <button key={type} className={secondary} onClick={() => download(type)}>
                <Download size={16} />Download {type.toUpperCase()}
              </button>)}
            </div>
            <p className="rounded-xl bg-blue-50 p-4 leading-relaxed text-blue-950">
              For local testing, keep the server running and both devices on the same Wi-Fi.
              Use your public deployment for printed codes.
              Changing the slug requires a new QR code. If sharing is unavailable, Share copies the link.
            </p>
          </div>
        </div>}
    </div>
  );
}
