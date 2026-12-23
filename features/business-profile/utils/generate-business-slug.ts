export function generateBusinessSlug(name: string) {
  return name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60).replace(/^-|-$/g, "");
}

export function publicUrl(slug: string) {
  const base = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  try {
    const url = new URL(base || origin);
    if (["http:", "https:"].includes(url.protocol)) return url.origin + "/b/" + encodeURIComponent(slug);
  } catch { /* Fall back to this app's origin when no valid base is configured. */ }
  return origin + "/b/" + encodeURIComponent(slug);
}
