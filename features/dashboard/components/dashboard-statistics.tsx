import { useBusinessStore } from "@/store/useBusinessStore";
import { status, useToday } from "@/features/offers/status";
import { demoActivities, demoStatistics } from "@/features/dashboard/data/dashboard-demo-data";

function DemoLabel() {
  return <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600">Demo data</span>;
}

export function DashboardStatistics() {
  const { offers, branches } = useBusinessStore();
  const today = useToday();
  const totals = [demoStatistics[0].value, offers.length, offers.filter(offer => status(offer, today) === "Published").length, branches.length];
  return (
    <section aria-label="Business statistics">
      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-lg font-semibold tracking-tight">Business snapshot</h2>
        <span className="text-xs text-slate-500">Views and trends are simulated</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {demoStatistics.map(({ title, icon: Icon, tone, points }, index) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
              <Icon size={19} className={tone} />{title}
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <strong className="text-3xl font-semibold tracking-tight tabular-nums">{totals[index]}</strong>
              <svg aria-hidden="true" viewBox="0 0 100 40" className={`h-9 w-22 ${tone}`}>
                <defs>
                  <linearGradient id={"line-" + index} x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="currentColor" stopOpacity=".18" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={points + " 100,40 0,40"} fill={`url(#line-${index})`} />
                <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RecentActivity() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold tracking-tight">Recent activity</h2>
        <DemoLabel />
      </div>
      <ul className="mt-3 divide-y divide-slate-100">
        {demoActivities.map(({ label, time, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3 py-3">
            <Icon className="shrink-0 text-slate-500" size={16} />
            <span>{label}</span>
            <span className="ml-auto shrink-0 text-xs text-slate-500">{time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
