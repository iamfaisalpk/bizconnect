"use client";

import { useState } from "react";
import { Heading, grid, panel } from "@/components/shared/Management";
import { useBusinessStore } from "@/store/useBusinessStore";
import { inputStyle } from "@/features/business-profile/components/business-form-field";

const metrics = ["Profile views", "QR scans", "Offer views", "Link clicks"];
const samples = [
  [60, 73, 54, 89, 106, 88, 110],
  [14, 20, 12, 29, 25, 43, 31],
  [30, 40, 28, 51, 69, 45, 60],
  [12, 15, 16, 21, 19, 32, 28],
];

function Ranking({ title, names, factor }: { title: string; names: string[]; factor: number }) {
  return (
    <section className={panel}>
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {!names.length && <p className="text-slate-600">Publish an offer to see example engagement.</p>}
      {names.slice(0, 5).map((name, i) => (
        <div key={i} className="mt-3">
          <div className="flex justify-between gap-2"><span className="truncate">{name}</span><strong>{Math.round(96 * factor / (i + 1))}</strong></div>
          <div className="mt-2 h-2 rounded bg-slate-100"><div className="h-full rounded bg-blue-500" style={{ width: 100 / (i + 1) + "%" }} /></div>
        </div>
      ))}
    </section>
  );
}

export default function Analytics() {
  const { offers, branches, profile } = useBusinessStore();
  const [period, setPeriod] = useState(7);
  const [metric, setMetric] = useState(0);
  const factor = period / 7;
  const values = samples[metric];
  return (
    <div className="space-y-6">
      <Heading title="Analytics" caption="Simulated data only. These numbers do not measure actual visits or scans.">
        <select aria-label="Time range" className={inputStyle + " max-w-48"} value={period} onChange={e => setPeriod(Number(e.target.value))}>
          {[7, 28, 91].map(days => <option value={days} key={days}>Last {days} days</option>)}
        </select>
      </Heading>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map((name, i) => (
          <button key={name} aria-pressed={metric === i} onClick={() => setMetric(i)}
            className={panel + " text-left aria-pressed:border-blue-500 aria-pressed:ring-1 aria-pressed:ring-blue-500"}>
            {name}<strong className="mt-2 block text-2xl">{(samples[i].reduce((sum, n) => sum + n, 0) * factor).toLocaleString("en-US")}</strong>
          </button>
        ))}
      </div>
      <section className={panel}>
        <h2 className="text-lg font-semibold">{metrics[metric]} · Demo</h2>
        <p className="mt-1 text-xs text-slate-500">Each bar covers {factor === 1 ? "one day" : factor + " days"}, oldest first.</p>
        <div className="mt-8 flex h-52 items-end justify-around gap-1 border-b border-slate-200">
          {values.map((value, i) => (
            <div key={i} className="flex h-full w-12 flex-col justify-end gap-2 text-center text-xs">
              {value * factor}
              <div className="rounded-t-md bg-blue-600" style={{ height: value / Math.max(...values) * 80 + "%" }} />
            </div>
          ))}
        </div>
      </section>
      <div className={grid}>
        <Ranking title="Popular offers · Demo" names={offers.filter(o => o.published).map(o => o.title)} factor={factor} />
        <Ranking title="Branch engagement · Demo" names={[profile.city, ...branches.filter(b => b.active).map(b => b.name)]} factor={factor} />
      </div>
    </div>
  );
}
