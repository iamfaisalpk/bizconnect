import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, PanelLeft, Settings } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/features/auth/types/auth";
import { useAuthStore } from "@/store/useAuthStore";
import { useBusinessStore } from "@/store/useBusinessStore";

type HeaderProps = {
  title: string;
  user: User;
  collapsed: boolean;
  toggle: () => void;
  openDrawer: () => void;
};

export function Header({ title, user, collapsed, toggle, openDrawer }: HeaderProps) {
  const business = useBusinessStore(state => state.profile.name);
  const logout = useAuthStore(state => state.logout);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 flex h-18 items-center gap-2 border-b border-slate-200 bg-white px-3 sm:gap-4 sm:px-6 xl:px-8">
      <button aria-label="Open menu" aria-controls="dashboard-drawer" aria-haspopup="dialog" className="p-2 lg:hidden" onClick={openDrawer}><Menu size={20} /></button>
      <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed}
        className="hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:block" onClick={toggle}><PanelLeft size={19} /></button>
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2">
        <Link href="/dashboard" className="hidden text-slate-500 hover:text-blue-700 sm:block">Dashboard</Link>
        <ChevronRight size={15} className="hidden text-slate-400 sm:block" />
        <span aria-current="page" className="truncate font-medium">{title}</span>
      </nav>
      <span className="ml-auto hidden max-w-48 truncate text-slate-600 md:block">{business}</span>
      <span aria-label="Notifications unavailable in demo" role="img" className="ml-auto border-r border-slate-200 px-3 py-1 text-slate-500 md:ml-0"><Bell size={19} /></span>
      <div ref={menu} className="relative" onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }} onKeyDown={event => {
        if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
      }}>
        <button ref={trigger} aria-label="Owner menu" aria-expanded={open} aria-controls="owner-actions"
          className="flex items-center gap-2 py-1" onClick={() => setOpen(!open)}>
          <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800">{initials}</span>
          <ChevronDown size={15} />
        </button>
        <div id="owner-actions" hidden={!open} className="absolute top-full right-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          <div className="mb-1 border-b border-slate-100 p-3 wrap-anywhere">
            <strong>{user.name}</strong><p className="text-xs text-slate-600">{user.email}</p>
          </div>
          <Link href="/dashboard/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg p-3 hover:bg-slate-50"><Settings size={16} />Settings</Link>
          <button className="flex w-full items-center gap-2 rounded-lg p-3 text-red-700 hover:bg-red-50" onClick={() => {
            logout();
            toast.success("Logged out");
          }}><LogOut size={16} />Log out</button>
        </div>
      </div>
    </header>
  );
}
