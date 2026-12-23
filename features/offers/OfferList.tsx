"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useBusinessStore } from "@/store/useBusinessStore";
import { EditorButtons, Empty, grid, Heading, panel, Photo, primary, secondary, TextField } from "@/components/shared/Management";
import { inputStyle } from "@/features/business-profile/components/business-form-field";
import { webHost } from "@/features/business-profile/utils/business-validation";
import { OfferCard } from "@/features/offers/OfferCard";
import { status, useToday } from "@/features/offers/status";
import type { Offer } from "@/types/business";

const empty: Offer = {
  id: "", title: "", description: "", type: "Percentage", image: "", discount: "", original: "",
  price: "", start: "", end: "", terms: "", cta: "", url: "", published: false,
};

export default function Offers() {
  const { offers, commit } = useBusinessStore();
  const day = useToday();
  const [draft, setDraft] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [preview, setPreview] = useState(false);

  function edit(item: Offer | null) {
    setDraft(item);
    setPreview(false);
    window.scrollTo(0, 0);
  }

  function field(key: keyof Offer) {
    return {
      id: key, name: key, value: String(draft?.[key] ?? ""),
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const value = event.target.value;
        setDraft(prev => prev && ({ ...prev, [key]: value }));
      },
    };
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!draft || busy) return;
    if (!draft.title.trim() || !draft.description.trim()) return toast.error("Enter a title and description.");
    if (draft.end < draft.start) return toast.error("End date must be on or after the start date.");
    if (draft.id && offers.find(o => o.id === draft.id)?.published && !draft.published &&
      !confirm("Unpublish this offer?")) return;
    if (draft.url && !webHost(draft.url)) return toast.error("Enter a valid CTA link.");
    if (draft.cta.trim() && !draft.url) return toast.error("Add a destination for your button.");
    if (draft.original && draft.price && Number(draft.price) > Number(draft.original)) return toast.error("Offer price exceeds original price.");
    const next = draft.id ? offers.map(item => item.id === draft.id ? draft : item)
      : [{ ...draft, id: crypto.randomUUID() }, ...offers];
    if (commit({ offers: next })) {
      setFilter("All");
      setQuery("");
      edit(null);
    }
  }

  if (draft) return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-5">
      <Heading title={draft.id ? "Edit offer" : "Create offer"} caption="Published offers appear during the selected dates." />
      <fieldset disabled={busy} className={panel + " min-w-0 space-y-4"}>
        <Photo image={draft.image} setBusy={setBusy} onChange={image => setDraft({ ...draft, image })} />
        <TextField label="Offer title" {...field("title")} maxLength={100} required />
        <label className="block font-medium">Description<textarea {...field("description")} maxLength={1000} rows={3} className={inputStyle} required /></label>
        <div className={grid}>
          <label className="space-y-1.5 font-medium"><span>Offer type</span>
            <select {...field("type")} className={inputStyle}><option>Percentage</option><option>Fixed amount</option></select>
          </label>
          <TextField label={draft.type === "Percentage" ? "Discount (%)" : "Discount amount"} {...field("discount")} type="number" min="0.01" step="0.01" max={draft.type === "Percentage" ? 100 : undefined} required />
          <TextField label="Original price (optional)" {...field("original")} type="number" min="0" step="0.01" />
          <TextField label="Offer price (optional)" {...field("price")} type="number" min="0" step="0.01" />
          <TextField label="Start date" {...field("start")} type="date" required />
          <TextField label="End date" {...field("end")} type="date" min={draft.start} required />
          <TextField label="Button text (optional)" {...field("cta")} maxLength={50} />
          <TextField label="Destination URL (optional)" {...field("url")} type="url" placeholder="https://" />
        </div>
        <TextField label="Terms and conditions (optional)" {...field("terms")} />
        <label className="flex items-center gap-2"><input type="checkbox" checked={draft.published}
          onChange={e => setDraft({ ...draft, published: e.target.checked })} />Publish during validity dates</label>
        <button type="button" className={secondary} onClick={() => setPreview(!preview)}>{preview ? "Hide preview" : "Preview offer"}</button>
        {preview && <OfferCard offer={draft} />}
        <EditorButtons cancel={() => edit(null)} />
      </fieldset>
    </form>
  );

  const results = offers.filter(item => (filter === "All" || status(item, day) === filter) &&
    (item.title + " " + item.description).toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="space-y-5">
      <Heading title="Offers" caption="Manage promotions and their visibility.">
        <button className={primary} onClick={() => edit({ ...empty, start: day })}><Plus size={17} />Create offer</button>
      </Heading>
      <div className="flex flex-wrap gap-3">
        <input aria-label="Search offers" placeholder="Search offers" type="search" className={inputStyle + " max-w-sm"} value={query} onChange={e => setQuery(e.target.value)} />
        <select className={inputStyle + " max-w-44"} aria-label="Filter offers" value={filter} onChange={e => setFilter(e.target.value)}>
          {["All", "Draft", "Scheduled", "Published", "Expired"].map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
      {!results.length && <Empty message={offers.length ? "No offers match these filters." : "Create your first offer to share a promotion."} />}
      <div className={grid}>
        {results.map(item => (
          <OfferCard offer={item} key={item.id}>
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 p-4">
              <strong className="mr-auto">{status(item, day)}</strong>
              <button className={secondary} onClick={() => edit(item)}>Edit</button>
              {(item.published || item.end >= day) && <button className={secondary} onClick={() => {
                if (item.published && !confirm("Unpublish this offer?")) return;
                commit({ offers: offers.map(o => o.id === item.id ? { ...o, published: !o.published } : o) });
              }}>{item.published ? "Unpublish" : "Publish"}</button>}
              <button className="p-2 text-red-700" onClick={() => {
                if (confirm("Delete " + item.title + "?")) commit({ offers: offers.filter(o => o.id !== item.id) });
              }}>Delete</button>
            </div>
          </OfferCard>
        ))}
      </div>
    </div>
  );
}
