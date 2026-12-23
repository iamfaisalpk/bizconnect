import { Suspense } from "react";
import DashboardLayout from "@/features/dashboard/components/dashboard-layout";

export const metadata = { title: "Dashboard | BizConnect" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p role="status" className="m-auto">Loading dashboard…</p>}>
      <DashboardLayout>{children}</DashboardLayout>
    </Suspense>
  );
}
