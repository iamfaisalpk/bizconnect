import { useEffect, useState } from "react";
import { publicSnapshot, useBusinessStore } from "@/store/useBusinessStore";
import { encodeSnapshot } from "./snapshot";

function shareBase(slug: string) {
  let origin = new URL(window.location.origin);
  const local = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"];
  if (local.includes(origin.hostname)) {
    const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
    if (configured) origin = new URL(configured);
    if (local.includes(origin.hostname) && process.env.NEXT_PUBLIC_DEV_LAN) {
      origin.hostname = process.env.NEXT_PUBLIC_DEV_LAN;
    }
    if (local.includes(origin.hostname) || !["http:", "https:"].includes(origin.protocol)) {
      throw new Error("Open the dashboard using your Wi-Fi address or public Vercel domain.");
    }
  }
  return origin.origin + "/b/" + slug;
}

export function useShareLink() {
  const business = useBusinessStore();
  const [result, setResult] = useState<{ business: typeof business; url: string; note: string }>();
  useEffect(() => {
    if (!business.visible || !business.completed) return;
    let active = true;
    async function generate() {
      try {
        const slug = business.profile.slug;
        const raw = publicSnapshot(slug);
        if (!raw) throw new Error("Save your profile before sharing.");
        if (!window.CompressionStream) throw new Error("Use a current browser to generate this QR code.");
        const link = await encodeSnapshot(shareBase(slug), raw);
        if (active) setResult({ business, ...link });
      } catch (error) {
        if (active) setResult({ business, url: "", note: error instanceof TypeError
          ? "Check NEXT_PUBLIC_APP_URL and restart the development server."
          : error instanceof Error ? error.message : "Could not create this QR code." });
      }
    }
    void generate();
    return () => { active = false; };
  }, [business]);
  return result?.business === business ? result : undefined;
}
