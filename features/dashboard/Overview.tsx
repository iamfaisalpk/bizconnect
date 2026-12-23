"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, CircleDashed } from "lucide-react";
import { useBusinessStore } from "@/store/useBusinessStore";
import { useAuthStore } from "@/store/useAuthStore";
import { navigation } from "@/features/dashboard/navigation";
import { BusinessLogo, BusinessProfileCard } from "@/features/dashboard/components/business-profile-card";
import { DashboardStatistics, RecentActivity } from "@/features/dashboard/components/dashboard-statistics";
import { calculateProfileCompletion } from "@/features/dashboard/utils/calculate-profile-completion";

function QuickActions() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="text-lg font-semibold tracking-tight">Quick actions</h2>
      <div className="mt-3 divide-y divide-slate-100">
        {navigation.filter(item => item.action).map(({ href, action, icon: Icon }) => (
          <Link key={href} href={href} className="group flex min-h-14 items-center gap-3 py-2 font-medium hover:text-blue-700">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100"><Icon size={18} /></span>
            {action}<ChevronRight className="ml-auto text-slate-400" size={17} />
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProfileCompletion() {
  const profile = useBusinessStore(state => state.profile);
  const { percent, missing } = calculateProfileCompletion(profile);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold tracking-tight">Profile completion</h2>
        <span className="font-semibold text-blue-700">{percent}%</span>
      </div>
      <div role="progressbar" aria-label="Profile completion" aria-valuenow={percent}
        className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-blue-600" style={{ width: percent + "%" }} />
      </div>
      <p className="mt-4 text-slate-600">{missing.length ? "Optional ways to improve your profile" : "Your profile includes all suggested details."}</p>
      <ul className="mt-3 space-y-2">
        {missing.slice(0, 3).map(item => (
          <li key={item} className="flex items-center gap-2"><CircleDashed className="text-blue-600" size={15} />{item}</li>
        ))}
      </ul>
      <Link href="/dashboard/profile" className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
        Edit Profile <ArrowRight size={16} />
      </Link>
    </section>
  );
}

export default function Overview() {
  const profile = useBusinessStore(state => state.profile);
  const completed = useBusinessStore(state => state.completed);
  const user = useAuthStore(state => state.user);
  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 basis-72">
          <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">Welcome back, {user?.name.split(" ")[0]}!</h1>
          <p className="mt-2 line-clamp-2 max-w-xl text-slate-600 wrap-anywhere">{profile.description}</p>
        </div>
        <div className="flex min-w-0 max-w-full items-center gap-3 sm:max-w-80">
          <BusinessLogo profile={profile} />
          <div className="min-w-0">
            <p className="truncate font-semibold">{profile.name}</p>
            <p className="truncate text-xs text-slate-600">{profile.category}</p>
            {completed && <span className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-700">
              <CheckCircle2 size={13} />Setup complete
            </span>}
          </div>
        </div>
      </section>
      <DashboardStatistics />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,1fr)]">
        <BusinessProfileCard profile={profile} />
        <QuickActions />
        <RecentActivity />
        <ProfileCompletion />
      </div>
    </div>
  );
}
