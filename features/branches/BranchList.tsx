"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { emptyProfile, type Branch } from "@/types/business";
import { useBusinessStore } from "@/store/useBusinessStore";
import { ContactLocationForm } from "@/features/business-profile/components/contact-location-form";
import { inputStyle } from "@/features/business-profile/components/business-form-field";
import { validateStep, phone } from "@/features/business-profile/utils/business-validation";
import { EditorButtons, Empty, grid, Heading, panel, Photo, primary, secondary, TextField } from "@/components/shared/Management";
import { LocationCard, locationKey } from "@/features/branches/LocationCard";

const empty: Branch = {
  id: "", name: "", code: "", image: "", phone: "", email: "", country: "", region: "",
  city: "", address: "", postal: "", maps: "", hours: {}, active: true,
};

export default function Branches() {
  const { profile, branches, commit } = useBusinessStore();
  const [draft, setDraft] = useState<Branch | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");

  function edit(branch: Branch | null) {
    setDraft(branch);
    setErrors({});
    window.scrollTo(0, 0);
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!draft || busy) return;
    const issues = validateStep({ ...emptyProfile, ...draft }, 1, []);
    setErrors(issues);
    if (!draft.name.trim() || !phone(draft.phone)) return toast.error("Enter a branch name and phone with 7–15 digits.");
    if (Object.keys(issues).length) return toast.error("Check the highlighted fields.");
    if ([profile, ...branches.filter(row => row.id !== draft.id)].some(row => locationKey(row) === locationKey(draft))) {
      return toast.error("This address already exists. Include the unit or floor if different.");
    }
    if (draft.id && branches.find(b => b.id === draft.id)?.active && !draft.active &&
      !confirm("Hide this branch from visitors?")) return;
    const next = draft.id ? branches.map(row => row.id === draft.id ? draft : row)
      : [{ ...draft, id: crypto.randomUUID() }, ...branches];
    if (commit({ branches: next })) {
      setQuery("");
      edit(null);
    }
  }

  if (draft) return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-5">
      <Heading title={draft.id ? "Edit branch" : "Add branch"} caption="Your primary business address stays unchanged." />
      <fieldset disabled={busy} className={panel + " min-w-0 space-y-5"}>
        <Photo image={draft.image} setBusy={setBusy} onChange={image => setDraft({ ...draft, image })} />
        <div className={grid}>
          {(["name", "code", "phone", "email"] as const).map(key => (
            <TextField key={key} name={key} label={{ name: "Branch name", code: "Code (optional)", phone: "Phone", email: "Email (optional)" }[key]}
              type={key === "email" ? "email" : key === "phone" ? "tel" : "text"} required={key === "name" || key === "phone"}
              value={draft[key]} onChange={event => setDraft({ ...draft, [key]: event.target.value })} />
          ))}
        </div>
        <ContactLocationForm branch profile={{ ...emptyProfile, ...draft }} errors={errors}
          update={patch => setDraft({ ...draft, ...patch })} />
        <label className="flex items-center gap-2"><input type="checkbox" checked={draft.active} onChange={e => setDraft({ ...draft, active: e.target.checked })} />Active on public website</label>
        <EditorButtons cancel={() => edit(null)} />
      </fieldset>
    </form>
  );

  const results = branches.filter(row => [row.name, row.code, row.city, row.address, row.phone].join(" ").toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="space-y-5">
      <Heading title="Branches" caption="Manage additional locations separately from your primary address.">
        <button className={primary} onClick={() => edit({ ...empty, country: profile.country })}><Plus size={17} />Add branch</button>
      </Heading>
      <input className={inputStyle + " max-w-sm"} aria-label="Search branches" type="search" placeholder="Search branches" value={query} onChange={e => setQuery(e.target.value)} />
      {!results.length && <Empty message={branches.length ? "No branches match your search." : "Only the primary business location is listed. Add another branch when ready."} />}
      <div className={grid}>
        {results.map(row => (
          <LocationCard key={row.id} place={row} name={row.name} image={row.image}>
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
              <strong className="mr-auto">{row.active ? "Active" : "Inactive"} {row.code}</strong>
              <button className={secondary} onClick={() => edit(row)}>Edit</button>
              <button className={secondary} onClick={() => {
                if (row.active && !confirm("Hide this branch from visitors?")) return;
                commit({ branches: branches.map(b => b.id === row.id ? { ...b, active: !b.active } : b) });
              }}>{row.active ? "Deactivate" : "Activate"}</button>
              <button className="p-2 text-red-700" onClick={() => {
                if (confirm("Delete " + row.name + "?")) commit({ branches: branches.filter(b => b.id !== row.id) });
              }}>Delete</button>
            </div>
          </LocationCard>
        ))}
      </div>
    </div>
  );
}
