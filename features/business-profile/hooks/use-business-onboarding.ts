import { useState } from "react";
import { toast } from "sonner";
import { useBusinessStore, takenSlugs } from "@/store/useBusinessStore";
import { validateStep } from "@/features/business-profile/utils/business-validation";

export function useBusinessOnboarding() {
  const { profile, update, owner, step, saved, save } = useBusinessStore();
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [taken, setTaken] = useState<string[]>([]);

  function move(target: number, edit = false) {
    if (busy || !owner) return;
    const complete = target === 5;
    try {
      if (target > step) {
        const slugs = takenSlugs(owner);
        setTaken(slugs);
        for (let i = 0; i < Math.min(target, 4); i++) {
          const issues = validateStep(profile, i, slugs);
          if (!Object.keys(issues).length) continue;
          setAttempted(true);
          if (i !== step) save(i);
          toast.error("Check the highlighted fields.", { id: "business-validation" });
          requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
          return;
        }
      }
      if (!save(complete ? 4 : target, complete)) throw new Error();
      toast.dismiss("business-validation");
      setAttempted(false);
      setEditing(edit);
      if (complete) toast.success("Business profile created");
      window.scrollTo({ top: 0 });
    } catch {
      toast.error("Could not save. Check available browser storage and try again.");
    }
  }

  return {
    fields: { profile, update, errors: attempted ? validateStep(profile, step, taken) : {} },
    busy, setBusy, step, saved, move, editing,
    saveProgress() {
      if (save()) toast.success("Progress saved in this browser");
      else toast.error("Unable to save. Check your browser storage.");
    },
  };
}
