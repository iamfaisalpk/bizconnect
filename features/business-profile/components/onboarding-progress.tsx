import { Check, ClipboardCheck, Link2, MapPin, Palette, Store } from "lucide-react";

export const steps = [
  [Store, "Business information", "Introduce your business and tell customers how to reach you."],
  [MapPin, "Contact & location", "Enter your main address and any additional ways to get in touch."],
  [Link2, "Social media & links", "Select a platform to add a link. You can skip this step."],
  [Palette, "Branding & public URL", "Choose your brand color and a memorable address for your page."],
  [ClipboardCheck, "Review & complete", "Check your details before saving this profile in your browser."],
] as const;

export function OnboardingProgress({ step, move }: { step: number; move: (step: number) => void }) {
  return (
    <nav aria-label="Setup progress" className="lg:sticky lg:top-8 lg:self-start">
      <div className="flex justify-between text-sm font-semibold">
        <span>Step {step + 1} of 5</span><span className="text-blue-700">{(step + 1) * 20}%</span>
      </div>
      <div role="progressbar" aria-label="Business setup" aria-valuenow={step + 1} aria-valuemin={0} aria-valuemax={5}
        className="mt-3 mb-5 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: (step + 1) * 20 + "%" }} />
      </div>
      <ol className="flex justify-between gap-1 lg:flex-col lg:gap-2">
        {steps.map(([Icon, title], index) => {
          const Mark = index < step ? Check : Icon;
          return (
            <li key={title}>
              <button type="button" disabled={index >= step} aria-current={step === index ? "step" : undefined}
                aria-label={title} onClick={() => move(index)}
                className={`flex w-full items-center gap-3 rounded-xl p-2 text-left text-sm font-medium lg:p-3 ${step === index ? "bg-blue-100/70 text-blue-800" : "text-slate-600 enabled:hover:bg-slate-100"}`}>
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${index === step ? "bg-blue-600 text-white" : index < step ? "bg-emerald-100 text-emerald-700" : "border border-slate-200 bg-white"}`}>
                  <Mark size={17} />
                </span>
                <span className="hidden lg:block">{title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
