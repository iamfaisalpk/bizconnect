import type { BusinessProfile } from "@/types/business";

export function calculateProfileCompletion(profile: BusinessProfile) {
  const required = [
    profile.name, profile.category, profile.description, profile.email, profile.phone,
    profile.address, profile.city, profile.region, profile.country, profile.slug, profile.color,
  ];
  const optional = [
    [profile.logo, "Upload a business logo"],
    [profile.cover, "Add a cover image"],
    [profile.website, "Add your business website"],
    [profile.whatsapp, "Add a WhatsApp number"],
    [profile.maps, "Connect a Google Maps link"],
    [Object.keys(profile.hours).length, "Set opening hours"],
    [Object.keys(profile.socials).length || profile.links.length, "Add a social or custom link"],
  ] as const;
  const missing = optional.filter(([value]) => !value).map(([, suggestion]) => suggestion);
  const filled = required.filter(value => value.trim()).length + optional.length - missing.length;
  return { percent: Math.round(100 * filled / (required.length + optional.length)), missing };
}
