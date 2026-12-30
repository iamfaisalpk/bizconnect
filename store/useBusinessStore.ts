import { create } from "zustand";
import { demoBusinessSlugs } from "@/data/demo";
import { emptyProfile, type BusinessData, type BusinessProfile } from "@/types/business";
import { generateBusinessSlug } from "@/features/business-profile/utils/generate-business-slug";
import { validateStep } from "@/features/business-profile/utils/business-validation";
import { toast } from "sonner";

const prefix = "bizconnect.business.";
const initial: BusinessData = {
  profile: emptyProfile, step: 0, completed: false, customSlug: false,
  offers: [], branches: [], visible: true, showEmail: true, showHours: true,
};

function read(raw: string | null): BusinessData {
  const data = raw ? JSON.parse(raw) : {};
  return {
    ...initial, ...data,
    profile: { ...emptyProfile, ...data.profile },
    step: Number.isInteger(data.step) && data.step >= 0 && data.step <= 4 ? data.step : 0,
  };
}

function* businesses() {
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(prefix)) continue;
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      const data = read(raw);
      if (data.completed === true) yield { key, data };
    } catch { /* Ignore an unreadable record belonging to a different account. */ }
  }
}

export function takenSlugs(owner: string) {
  const taken = [...demoBusinessSlugs];
  for (const { key, data } of businesses()) {
    if (key !== prefix + owner) taken.push(data.profile.slug);
  }
  return taken;
}

// A stable serialized snapshot for the public route, independent of the signed-in owner.
export function publicSnapshot(slug: string) {
  try {
    for (const { data } of businesses()) {
      if (data.visible && data.profile.slug === slug) {
        const { profile, offers, branches, showEmail, showHours } = data;
        return JSON.stringify({
          profile: { ...profile, email: showEmail ? profile.email : "", hours: showHours ? profile.hours : {} },
          offers: offers.filter(item => item.published),
          branches: branches.filter(item => item.active).map(branch => ({
            ...branch, email: showEmail ? branch.email : "", hours: showHours ? branch.hours : {}, code: "",
          })),
        });
      }
    }
  } catch { return null; }
  return null;
}

type Changes = Partial<Pick<BusinessData, "profile" | "offers" | "branches" | "visible" | "showHours" | "showEmail">>;
type BusinessState = BusinessData & {
  shareUrl: string;
  publishing: boolean;
  publishError: string;
  publish: (start?: boolean) => void;
  // Reset cached dashboard editors when another page saves the profile.
  profileRevision: number;
  owner: string | null;
  saved: boolean;
  load: (email: string | null, force?: boolean) => void;
  update: (changes: Partial<BusinessProfile>) => void;
  save: (step?: number, completed?: boolean) => boolean;
  commit: (patch: Changes) => boolean;
  clear: () => void;
};

function snapshot(state: BusinessState): BusinessData {
  const { profile, customSlug, step, completed, offers, branches, visible, showEmail, showHours } = state;
  return { profile, customSlug, step, completed, offers, branches, visible, showEmail, showHours };
}

export const useBusinessStore = create<BusinessState>((set, get) => {
  let queue = Promise.resolve();
  let revision = 0;
  const idle = { shareUrl: "", publishing: false, publishError: "" };

  function publish(start = false) {
    const { owner, profile, visible, completed } = get();
    if (!owner || !completed) return;
    const key = "bizconnect.publish." + owner;
    let secret = localStorage.getItem(key);
    if (!secret && !start) return;
    if (!secret) {
      secret = Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(key, secret);
    }
    const body = visible ? publicSnapshot(profile.slug) : "null";
    if (!body) return;
    const current = ++revision;
    set({ ...idle, publishing: true });
    // Serialize edits so an older upload cannot undo a later visibility change.
    queue = queue.then(async () => {
      try {
        const response = await fetch("/api/public-profile", {
          method: "POST", headers: { "Content-Type": "application/json", "x-edit-key": secret },
          body, signal: AbortSignal.timeout(30000),
        });
        if (response.status === 413) throw new Error("Reduce image sizes and try again.");
        if (!response.ok) throw new Error(response.status === 422 || response.status === 503
          ? await response.text() : "Could not update the public profile.");
        const { origin, id } = await response.json();
        if (current === revision) set({ ...idle, shareUrl: visible ? origin + "/b/" + profile.slug + "?id=" + id : "" });
      } catch (error) {
        const publishError = "Public profile update failed. " + (error instanceof Error ? error.message : "Please retry.");
        if (current === revision) set({ ...idle, publishError });
        toast.error(publishError + " The previous version may still be online.");
      }
    });
  }

  function write(data: BusinessData, refreshEditors = false) {
    const { owner } = get();
    if (!owner) return false;
    try {
      localStorage.setItem(prefix + owner, JSON.stringify(data));
      set({ ...data, saved: true, profileRevision: get().profileRevision + Number(refreshEditors) });
      window.dispatchEvent(new Event("business-updated"));
      return true;
    } catch {
      set({ saved: false });
      return false;
    }
  }

  return {
    ...initial, ...idle, publish, profileRevision: 0, owner: null, saved: true,
    load(owner, force = false) {
      if (owner === get().owner && !force) return;
      revision++;
      set(idle);
      try {
        const data = read(owner ? localStorage.getItem(prefix + owner) : null);
        const taken = owner && data.completed ? takenSlugs(owner) : [];
        const completed = data.completed === true && !!owner &&
          [0, 1, 2, 3].every(i => !Object.keys(validateStep(data.profile, i, taken)).length);
        set({ ...snapshot({ ...get(), ...data }), owner, completed, saved: true, profileRevision: get().profileRevision + 1 });
        publish();
      } catch {
        set({ ...initial, owner, saved: false });
      }
    },
    update(changes) {
      const state = get();
      const profile = { ...state.profile, ...changes };
      const customSlug = state.customSlug || changes.slug !== undefined;
      if (changes.name !== undefined && !customSlug) profile.slug = generateBusinessSlug(profile.name);
      set({ profile, customSlug, saved: false });
      get().save();
    },
    save(step = get().step, completed = false) {
      return write({ ...snapshot(get()), step, completed });
    },
    commit(patch) {
      const current = get();
      if (!current.completed || !current.owner) return false;
      if (patch.profile && takenSlugs(current.owner).includes(patch.profile.slug)) {
        toast.error("That public address is already taken.");
        return false;
      }
      if (!write({ ...snapshot(current), ...patch }, !!patch.profile)) {
        toast.error("Unable to save. Check browser storage or use a smaller image.");
        return false;
      }
      publish();
      toast.success("Changes saved");
      return true;
    },
    clear() {
      const { owner } = get();
      if (!owner) return;
      try {
        set({ visible: false });
        publish();
        localStorage.removeItem(prefix + owner);
        set({ ...initial, saved: true, profileRevision: get().profileRevision + 1 });
        window.dispatchEvent(new Event("business-updated"));
        toast.success("Business data cleared");
      } catch { toast.error("Could not clear this browser’s data."); }
    },
  };
});
