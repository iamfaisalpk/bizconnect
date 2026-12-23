import { notFound } from "next/navigation";
import { navigation } from "@/features/dashboard/navigation";
import ProfileEditor from "@/features/business-profile/BusinessProfileForm";
import Offers from "@/features/offers/OfferList";
import Branches from "@/features/branches/BranchList";
import QRCodePanel from "@/features/qr-code/QRCodePanel";
import Analytics from "@/features/analytics/Analytics";

export const instant = false;

export function generateStaticParams() {
  return navigation.slice(1).map(item => ({ module: item.href.split("/").pop()! }));
}

export default async function ModulePage({ params }: PageProps<"/dashboard/[module]">) {
  const { module } = await params;
  switch (module) {
    case "profile":
    case "links":
    case "settings": return <ProfileEditor key={module} mode={module} />;
    case "offers": return <Offers />;
    case "branches": return <Branches />;
    case "qr-code": return <QRCodePanel />;
    case "analytics": return <Analytics />;
    default: notFound();
  }
}
