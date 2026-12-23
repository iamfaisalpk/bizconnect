export const categories = [
  "Retail & Shopping", "Restaurant & Food", "Fashion & Clothing", "Beauty & Wellness",
  "Healthcare", "Education", "Technology", "Professional Services", "Travel & Hospitality", "Other",
];

export const platforms = [
  "Instagram", "Facebook", "WhatsApp", "YouTube", "X / Twitter", "LinkedIn",
  "TikTok", "Pinterest", "Telegram", "Google Business Profile",
] as const;

export type Platform = typeof platforms[number];
export type Hours = { open: string; close: string };
export type CustomLink = { title: string; url: string; icon: string; description?: string };

export const emptyProfile = {
  name: "", category: "", description: "", email: "", phone: "", alternate: "",
  logo: "", cover: "", country: "", region: "", city: "", address: "", postal: "",
  maps: "", website: "", whatsapp: "", color: "#155dfc", slug: "",
  hours: {} as Record<string, Hours>,
  socials: {} as Partial<Record<Platform, string>>,
  links: [] as CustomLink[],
};

export type BusinessProfile = typeof emptyProfile;
export type BusinessDraft = {
  profile: BusinessProfile;
  step: number;
  completed: boolean;
  customSlug: boolean;
};
export type FormProps = {
  profile: BusinessProfile;
  update: (changes: Partial<BusinessProfile>) => void;
  errors: Record<string, string>;
};

export type Offer = {
  id: string;
  title: string;
  description: string;
  image: string;
  type: "Percentage" | "Fixed amount";
  discount: string;
  original: string;
  price: string;
  start: string;
  end: string;
  terms: string;
  cta: string;
  url: string;
  published: boolean;
};

export type LocationInfo = Pick<BusinessProfile,
  "address" | "country" | "city" | "region" | "postal" | "maps" | "hours" | "phone" | "email">;

export type Branch = LocationInfo & {
  id: string;
  name: string;
  code: string;
  image: string;
  active: boolean;
};

export type BusinessData = BusinessDraft & {
  offers: Offer[];
  branches: Branch[];
  visible: boolean;
  showHours: boolean;
  showEmail: boolean;
};
