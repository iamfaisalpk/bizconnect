"use client";

import { useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Save } from "lucide-react";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import { AccountHeader } from "@/features/auth/components/AccountHeader";
import { useBusinessOnboarding } from "@/features/business-profile/hooks/use-business-onboarding";
import { OnboardingProgress, steps } from "@/features/business-profile/components/onboarding-progress";
import { BusinessInformationForm } from "@/features/business-profile/components/business-information-form";
import { ContactLocationForm } from "@/features/business-profile/components/contact-location-form";
import { SocialLinksForm } from "@/features/business-profile/components/social-links-form";
import { BusinessBrandingForm } from "@/features/business-profile/components/business-branding-form";
import { BusinessReview } from "@/features/business-profile/components/business-review";

export default function BusinessOnboarding() {
  const { visible, user } = useAuthGate("onboarding");
  return visible && user ? <Wizard key={user.email} /> : null;
}

function Wizard() {
  const { fields, step, saved, move, busy, setBusy, saveProgress, editing } = useBusinessOnboarding();
  const heading = useRef<HTMLHeadingElement>(null);
  const [, title, description] = steps[step];
  const review = step === 4;
  const Section = [BusinessInformationForm, ContactLocationForm, SocialLinksForm, BusinessBrandingForm][step];

  function navigate(target: number, edit = false) {
    move(target, edit);
    heading.current?.focus({ preventScroll: true });
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-dvh bg-slate-50 font-sans text-sm text-slate-900 scheme-light accent-blue-600 [&_button:enabled]:cursor-pointer [&_button:disabled]:cursor-default">
        <AccountHeader disabled={busy} />
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Set up your business</h1>
            <div className="flex items-center gap-3">
              <span className={saved ? "text-xs text-slate-600" : "text-xs text-red-700"}>
                {busy ? "Processing image…" : saved ? "Saved in this browser" : "Unsaved changes"}
              </span>
              <button type="button" disabled={busy} onClick={saveProgress}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium shadow-xs hover:bg-slate-100">
                <Save size={16} /> Save progress
              </button>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
            <OnboardingProgress step={step} move={target => navigate(target)} />
            <form noValidate className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
              onSubmit={event => {
                event.preventDefault();
                navigate(editing ? 4 : step + 1);
              }}>
              <h2 tabIndex={-1} ref={heading} className="text-xl font-semibold tracking-tight outline-none sm:text-2xl">{title}</h2>
              <p className="mt-1.5 mb-6 leading-relaxed text-slate-600">{description}</p>
              <motion.fieldset key={step} disabled={busy} initial={{ y: 7 }} animate={{ y: 0 }} className="min-w-0">
                {review ? <BusinessReview profile={fields.profile} edit={target => navigate(target, true)} /> :
                  <Section {...fields} setBusy={setBusy} />}
              </motion.fieldset>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <button type="button" disabled={!step || busy} onClick={() => navigate(step - 1)}
                  className="flex items-center gap-2 py-3 font-medium text-slate-700 disabled:text-slate-400">
                  <ArrowLeft size={16} /> Previous
                </button>
                <button disabled={busy} type="submit"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60">
                  {review ? <>Complete Business Setup <Check size={17} /></> :
                    <>{editing ? "Back to review" : "Continue"} <ArrowRight size={17} /></>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}
