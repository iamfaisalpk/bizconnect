import type { ReactNode } from "react";
import type { BusinessProfile, FormProps } from "@/types/business";

export const inputStyle = "block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base font-normal text-slate-900 shadow-xs outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-3 focus:ring-blue-100 aria-invalid:border-red-500 sm:text-sm";

type FieldProps = {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

export function Field({ label, id, error, optional, children }: FieldProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-800">
        {label}{optional && <span className="ml-1 text-xs font-normal text-slate-500">(optional)</span>}
      </label>
      {children}
      {error && <p id={id + "-error"} role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}

type Key = { [K in keyof BusinessProfile]: BusinessProfile[K] extends string ? K : never }[keyof BusinessProfile];

export function BusinessField({ form, name, label, optional, options, placeholder, type = "text" }: {
  form: FormProps; name: Key; label: string; optional?: boolean;
  options?: string[]; placeholder?: string; type?: string;
}) {
  const error = form.errors[name];
  const props = {
    id: name, name, value: form.profile[name], required: !optional, className: inputStyle,
    "aria-invalid": !!error, "aria-describedby": error ? name + "-error" : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      form.update({ [name]: event.target.value }),
  };
  return (
    <Field label={label} id={name} error={error} optional={optional}>
      {options ? (
        <select {...props}>
          <option value="">{placeholder ?? "Select " + label.toLowerCase()}</option>
          {options.map(option => <option key={option}>{option}</option>)}
        </select>
      ) : name === "description" ? (
        <>
          <textarea {...props} rows={3} maxLength={500} placeholder={placeholder} />
          <p className="mt-1 text-right text-xs text-slate-500">{props.value.length} / 500</p>
        </>
      ) : <input {...props} type={type} maxLength={name === "name" ? 90 : 300} placeholder={placeholder} />}
    </Field>
  );
}
