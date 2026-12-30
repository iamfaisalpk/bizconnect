import { z } from "zod";
import { platforms } from "../../types/business";

const text = z.string();
const locationFields = {
  address: text, country: text, region: text, city: text, postal: text, maps: text,
  phone: text, email: text,
  hours: z.record(text, z.object({ open: text, close: text })),
};

// Parse on both sides. Only these public text fields can travel in a QR.
const schema = z.object({
  profile: z.object({
    ...locationFields, slug: text.regex(/^[a-z0-9-]{2,60}$/), name: text.min(1),
    category: text, description: text, alternate: text, whatsapp: text, website: text,
    color: text.regex(/^#[a-f0-9]{6}$/i),
    socials: z.partialRecord(z.enum(platforms), text),
    links: z.array(z.object({ title: text, url: text, icon: text, description: text.optional() })),
  }),
  offers: z.array(z.object({
    id: text, title: text, description: text, type: text, discount: text, original: text,
    price: text, start: text, end: text, terms: text, cta: text, url: text, published: z.literal(true),
  })),
  branches: z.array(z.object({ ...locationFields, id: text, name: text, active: z.literal(true) })),
});

const maxBytes = 48 * 1024;
const maxUrl = 1200;

export async function encodeSnapshot(base: string, raw: string) {
  const full = schema.parse(JSON.parse(raw));
  const profile = full.profile;
  const { name, slug, category, city, phone, color } = profile;
  const contact = {
    name, slug, category, city, phone, color, email: "", alternate: "", whatsapp: "",
    website: "", description: "", address: "", region: "", country: "", postal: "",
    maps: "", hours: {}, socials: {}, links: [],
  };
  const options = [
    { data: full, note: "" },
    { data: { profile, offers: [], branches: [] }, note: "Offers and branches were too large to include." },
    { data: { profile: contact, offers: [], branches: [] }, note: "Only the business name, category, city and phone fit in this code." },
  ];
  for (const { data, note } of options) {
    const input = new Blob([JSON.stringify(data)]);
    if (input.size > maxBytes) continue;
    const stream = input.stream().pipeThrough(new CompressionStream("deflate"));
    const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    if (bytes.length > maxUrl) continue;
    const token = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    const url = base + "#v1=" + token;
    if (url.length <= maxUrl) return { url, note };
  }
  throw new Error("Shorten your business details to fit the QR code.");
}

export async function decodeSnapshot(hash: string, slug: string) {
  if (!/^#v1=[A-Za-z0-9_-]{1,1200}$/.test(hash)) throw new Error("Invalid QR code");
  const encoded = hash.slice(4).replaceAll("-", "+").replaceAll("_", "/");
  const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
  let total = 0;
  const bounded = stream.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      total += chunk.length;
      if (total > maxBytes) throw new Error("Oversized QR code");
      controller.enqueue(chunk);
    },
  }));
  const data = schema.parse(await new Response(bounded).json());
  if (data.profile.slug !== slug) throw new Error("Incorrect business address");
  return JSON.stringify(data);
}
