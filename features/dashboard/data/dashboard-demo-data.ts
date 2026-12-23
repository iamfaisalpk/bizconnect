import { BadgeCheck, Eye, MapPin, Palette, Pencil, Share2, Store, Tags } from "lucide-react";

export const demoStatistics = [
  { title: "Total Profile Views", value: "2,486", icon: Eye, tone: "text-blue-600", points: "0,31 11,24 22,28 33,15 44,19 55,13 66,17 77,6 88,10 100,2" },
  { title: "Total Offers", value: "12", icon: Tags, tone: "text-violet-600", points: "0,30 12,30 23,23 36,23 48,16 63,16 74,11 87,11 100,4" },
  { title: "Active Offers", value: "5", icon: BadgeCheck, tone: "text-emerald-600", points: "0,30 12,20 24,24 36,12 48,18 60,9 72,14 84,14 100,5" },
  { title: "Total Branches", value: "3", icon: MapPin, tone: "text-orange-600", points: "0,29 22,29 35,19 55,19 69,9 83,9 100,9" },
];

export const demoActivities = [
  { label: "Business information updated", time: "2 hours ago", icon: Pencil },
  { label: "Social link added", time: "Yesterday", icon: Share2 },
  { label: "Brand colors updated", time: "3 days ago", icon: Palette },
  { label: "Business profile created", time: "5 days ago", icon: Store },
];
