import Link from "next/link";
import { X } from "lucide-react";
import { Brand } from "@/features/home/HomeShared";
import { navigation } from "@/features/dashboard/navigation";

type SidebarProps = { active: string; collapsed?: boolean; close?: () => void };

export function Sidebar({ active, collapsed = false, close }: SidebarProps) {
  return (
    <div className="flex h-full flex-col overflow-y-auto scrollbar-none">
      <div className={`flex h-18 shrink-0 items-center ${collapsed ? "justify-center" : "justify-between px-6"}`}>
        <Brand href="/dashboard" compact={collapsed} />
        {close && <button type="button" className="p-2" onClick={close} aria-label="Close menu"><X size={20} /></button>}
      </div>
      <nav aria-label="Dashboard" className="px-3 py-5">
        {[
          { group: "Workspace", items: navigation.slice(0, 2) },
          { group: "Business tools", items: navigation.slice(2, 6) },
          { group: "Insights & account", items: navigation.slice(6) },
        ].map(({ group, items }) => (
          <div key={group} className="mb-7 space-y-1">
            {collapsed ? <hr className="mx-3 mb-3 border-slate-200" /> :
              <p className="mb-2 px-3 text-[11px] font-semibold tracking-widest text-slate-500 uppercase">{group}</p>}
            {items.map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} onClick={close} title={collapsed ? label : undefined}
                aria-label={label} aria-current={active === href ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium ${collapsed ? "justify-center" : ""}
                  ${active === href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
                <Icon size={19} strokeWidth={1.8} />{!collapsed && label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </div>
  );
}
