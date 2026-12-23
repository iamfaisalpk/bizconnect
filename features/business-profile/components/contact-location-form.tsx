import type { FormProps } from "@/types/business";
import { BusinessField, inputStyle } from "@/features/business-profile/components/business-form-field";

const countries = ["Australia", "Bangladesh", "Brazil", "Canada", "France", "Germany", "India", "Indonesia",
  "Ireland", "Italy", "Japan", "Kenya", "Kuwait", "Malaysia", "Nepal", "Netherlands", "New Zealand",
  "Nigeria", "Oman", "Pakistan", "Philippines", "Qatar", "Saudi Arabia", "Singapore", "South Africa",
  "Spain", "Sri Lanka", "United Arab Emirates", "United Kingdom", "United States"];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function ContactLocationForm(form: FormProps & { branch?: boolean }) {
  const { profile: { hours }, update, errors } = form;
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <BusinessField form={form} name="country" label="Country" options={countries} />
        <BusinessField form={form} name="region" label="State / Region" />
        <BusinessField form={form} name="city" label="City" />
        <BusinessField form={form} name="postal" label="Postal code" optional />
        <div className="sm:col-span-2"><BusinessField form={form} name="address" label="Full business address" placeholder="Building, street and neighborhood" /></div>
        <BusinessField form={form} name="maps" label="Google Maps URL" type="url" optional />
        {!form.branch && <>
        <BusinessField form={form} name="website" label="Business website" type="url" optional />
        <BusinessField form={form} name="whatsapp" label="WhatsApp number" type="tel" optional />
        </>}
      </div>
      <details open={Object.keys(hours).length > 0 || Object.keys(errors).some(day => days.includes(day)) || undefined} className="rounded-xl border border-slate-200 px-4 py-3">
        <summary className="cursor-pointer font-medium">Opening hours (optional)</summary>
        <p className="my-3 text-sm text-slate-600">Select the days you open. Times are local.</p>
        {days.map(day => (
          <div key={day} className="flex flex-wrap items-center gap-2 border-t border-slate-100 py-2">
            <label className="flex w-32 items-center gap-2">
              <input type="checkbox" checked={!!hours[day]} onChange={event => {
                const next = { ...hours };
                if (event.target.checked) next[day] = { open: "09:00", close: "17:00" };
                else delete next[day];
                update({ hours: next });
              }} />{day}
            </label>
            {hours[day] && <div className="grid min-w-0 grid-cols-2 gap-2">
              {(["open", "close"] as const).map(key => (
                <input key={key} aria-label={day + " " + key} type="time" className={inputStyle}
                  aria-invalid={!!errors[day]} value={hours[day][key]} onChange={event =>
                    update({ hours: { ...hours, [day]: { ...hours[day], [key]: event.target.value } } })} />
              ))}
            </div>}
            {errors[day] && <p role="alert" className="text-xs text-red-700">{errors[day]}</p>}
          </div>
        ))}
      </details>
    </div>
  );
}
