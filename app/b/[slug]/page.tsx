import { Suspense } from "react";
import PublicProfile from "@/features/public-profile/PublicProfile";

export const metadata = { title: "Business profile | BizConnect" };

export default function PublicPage({ params }: PageProps<"/b/[slug]">) {
  return (
    <Suspense fallback={<p className="m-auto" role="status">Loading business…</p>}>
      <PublicProfile params={params} />
    </Suspense>
  );
}
