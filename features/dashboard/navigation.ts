import {
  ChartNoAxesCombined, LayoutDashboard, MapPin, QrCode, Settings, Share2, Store, Tags,
} from "lucide-react";

export const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "My Business Profile", icon: Store, action: "Edit Business Profile" },
  { href: "/dashboard/offers", label: "Offers", icon: Tags, action: "Create New Offer" },
  { href: "/dashboard/branches", label: "Branches", icon: MapPin, action: "Add New Branch" },
  { href: "/dashboard/links", label: "Social & Links", icon: Share2, action: "Manage Social Links" },
  { href: "/dashboard/qr-code", label: "QR Code", icon: QrCode, action: "Generate QR Code" },
  { href: "/dashboard/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];
