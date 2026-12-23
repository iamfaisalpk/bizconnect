import { categories, type BusinessProfile, type Platform } from "@/types/business";

const hosts: Record<Platform, string[]> = {
  Instagram: ["instagram.com"], Facebook: ["facebook.com", "fb.com"],
  WhatsApp: ["wa.me", "whatsapp.com"], YouTube: ["youtube.com", "youtu.be"],
  "X / Twitter": ["x.com", "twitter.com"], LinkedIn: ["linkedin.com"],
  TikTok: ["tiktok.com"], Pinterest: ["pinterest.com", "pin.it"],
  Telegram: ["t.me", "telegram.me"], "Google Business Profile": ["business.google.com", "g.page", "share.google"],
};

export function webHost(value: string) {
  try {
    const url = new URL(value);
    if (!/^https?:\/\/[^\s]+$/i.test(value) || url.username || url.password ||
      !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(url.hostname)) return "";
    return url.hostname;
  } catch {
    return "";
  }
}

function isMap(value: string) {
  const host = webHost(value);
  if (!host) return false;
  const path = new URL(value).pathname;
  if (host === "maps.app.goo.gl") return path.length > 1;
  if (host === "goo.gl") return path.startsWith("/maps/");
  return /^(?:www\.|maps\.)?google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(host) &&
    (host.startsWith("maps.") || /^\/maps(?:\/|$)/.test(path));
}

export const phone = (s: string) => /^\+?[\d ()-]+$/.test(s) && /^\d{7,15}$/.test(s.replace(/\D/g, ""));
const text = (s: string, min = 2) => s.trim().length >= min && /[\p{L}\p{N}]/u.test(s);

export function validateStep(p: BusinessProfile, step: number, taken: string[]) {
  const errors: Record<string, string> = {};
  if (step === 0) {
    if (!text(p.name) || p.name.length > 90) errors.name = "Enter a business name with 2–90 characters.";
    if (!categories.includes(p.category)) errors.category = "Select a category.";
    if (!text(p.description) || p.description.length > 500) errors.description = "Describe your business in up to 500 characters.";
    if (!/^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(p.email)) errors.email = "Enter a valid business email.";
    if (!phone(p.phone)) errors.phone = "Enter a phone number with 7–15 digits.";
    if (p.alternate && !phone(p.alternate)) errors.alternate = "Use 7–15 digits.";
  }
  if (step === 1) {
    for (const key of ["country", "region", "city", "address"] as const) {
      if (!text(p[key], key === "address" ? 5 : 2)) errors[key] = "Enter a valid " +
        ({ country: "country", region: "state or region", city: "city", address: "full business address" })[key] + ".";
    }
    if (p.postal && !/^[\p{L}\p{N}][\p{L}\p{N} -]{1,14}$/u.test(p.postal)) errors.postal = "Check your postal code.";
    if (p.maps && !isMap(p.maps)) errors.maps = "Paste a Google Maps link including https://";
    if (p.website && !webHost(p.website)) errors.website = "Enter a website starting with https:// or http://";
    if (p.whatsapp && !phone(p.whatsapp)) errors.whatsapp = "Use 7–15 digits.";
    for (const [day, hours] of Object.entries(p.hours)) {
      if (!hours.open || !hours.close || hours.close <= hours.open) errors[day] = "Closing time must be after opening time.";
    }
  }
  if (step === 2) {
    for (const platform of Object.keys(p.socials) as Platform[]) {
      const url = p.socials[platform] ?? "";
      const host = webHost(url);
      if (!hosts[platform].some(domain => host === domain || host.endsWith("." + domain)) &&
        !(platform === "Google Business Profile" && isMap(url))) {
        errors[platform] = "Enter a valid " + platform + " URL or remove this entry.";
      }
    }
    p.links.forEach((link, index) => {
      if (!text(link.title, 1)) errors["title" + index] = "Enter a title.";
      if (!webHost(link.url)) errors["url" + index] = "Enter a full URL or remove this link.";
    });
  }
  if (step === 3) {
    if (!/^#[a-f\d]{6}$/i.test(p.color)) errors.color = "Choose a brand color.";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) || p.slug.length < 2 || p.slug.length > 60) {
      errors.slug = "Use 2–60 lowercase letters, numbers and single hyphens.";
    } else if (taken.includes(p.slug)) errors.slug = "That address is taken. Try another slug.";
  }
  return errors;
}
