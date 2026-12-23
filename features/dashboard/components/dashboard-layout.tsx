"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { navigation } from "@/features/dashboard/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { visible, user } = useAuthGate("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const current = navigation.find(item => item.href === pathname);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => drawer.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  if (!visible || !user) return <p role="status" className="m-auto">Loading dashboard…</p>;

  return (
    <div className="min-h-dvh bg-[#f6f8fc] font-sans text-sm text-slate-900 scheme-light [&_button:enabled]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-blue-600">
      <aside className={`fixed inset-y-0 left-0 hidden border-r border-slate-200 bg-white lg:block ${collapsed ? "w-20" : "w-63"}`}>
        <Sidebar active={pathname} collapsed={collapsed} />
      </aside>
      <dialog ref={drawer} aria-label="Dashboard menu" id="dashboard-drawer"
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-dvh w-76 max-w-[90vw] bg-white text-slate-900 backdrop:bg-slate-950/40"
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        <Sidebar active={pathname} close={() => drawer.current?.close()} />
      </dialog>
      <div className={collapsed ? "lg:pl-20" : "lg:pl-63"}>
        <Header key={pathname} title={current?.label ?? "Dashboard"} user={user} collapsed={collapsed}
          toggle={() => setCollapsed(value => !value)} openDrawer={() => drawer.current?.showModal()} />
        <main key={user.email} className="mx-auto max-w-7xl p-4 sm:p-6 xl:p-8">{children}</main>
      </div>
    </div>
  );
}
