import { createHash } from "node:crypto";
import { networkInterfaces } from "node:os";
import { publicRecord } from "@/lib/public-profiles";

function shareOrigin(request: Request) {
  const origin = new URL(request.headers.get("origin") || request.url);
  if (!process.env.VERCEL && ["localhost", "127.0.0.1", "[::1]", "0.0.0.0"].includes(origin.hostname)) {
    const lan = Object.values(networkInterfaces()).flat().find(entry =>
      entry?.family === "IPv4" && !entry.internal && /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(entry.address));
    if (!lan) return null;
    origin.hostname = lan.address;
  }
  return origin.origin;
}

export async function POST(request: Request) {
  const secret = request.headers.get("x-edit-key") || "";
  if (!/^[a-f0-9]{64}$/.test(secret)) return new Response(null, { status: 400 });
  const id = createHash("sha256").update(secret).digest("hex");
  const raw = await request.text();
  if (Buffer.byteLength(raw) > 4_000_000) return new Response(null, { status: 413 });
  const data = await Promise.resolve().then(() => JSON.parse(raw)).catch(() => false);
  if (data !== null && (!data?.profile || typeof data.profile.slug !== "string" ||
    !Array.isArray(data.offers) || !Array.isArray(data.branches))) {
    return new Response(null, { status: 400 });
  }
  const origin = shareOrigin(request);
  if (data && !origin) return new Response("Connect to Wi-Fi or open the dashboard using your LAN address.", { status: 422 });
  try {
    await publicRecord(id, data ? raw : null);
    return Response.json({ id, origin });
  } catch {
    return new Response("Check the server's Redis REST URL and token, then retry.", { status: 503 });
  }
}
