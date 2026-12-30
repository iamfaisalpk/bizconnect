import { Suspense } from "react";
import PublicProfile from "@/features/public-profile/PublicProfile";
import { publicRecord } from "@/lib/public-profiles";

export const metadata = { title: "Business profile | BizConnect" };

async function Profile({ params, searchParams }: PageProps<"/b/[slug]">) {
  const { slug } = await params;
  const { id } = await searchParams;
  if (id === undefined) return <PublicProfile slug={slug} />;
  let published: string | null;
  try {
    const raw = typeof id === "string" ? await publicRecord(id) : null;
    published = raw && JSON.parse(raw).profile.slug === slug ? raw : null;
  } catch {
    return <p className="m-auto">Could not load this profile. Please try again later.</p>;
  }
  return <PublicProfile slug={slug} published={published} />;
}

export default function PublicPage(props: PageProps<"/b/[slug]">) {
  return (
    <Suspense fallback={<p className="m-auto" role="status">Loading business…</p>}>
      <Profile {...props} />
    </Suspense>
  );
}
