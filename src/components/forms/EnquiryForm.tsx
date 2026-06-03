"use client";

import { useMemo, useState } from "react";
import type { FormField } from "@/types";

type EnquiryFormProps = {
  fields: FormField[];
  enquiryType: string;
  sourcePage: string;
  submitLabel?: string;
};

type FormState = "idle" | "loading" | "success" | "error";

export function EnquiryForm({ fields, enquiryType, sourcePage, submitLabel = "Submit Enquiry" }: EnquiryFormProps) {
  const initialValues = useMemo(
    () => Object.fromEntries(fields.map((field) => [field.name, ""])),
    [fields]
  );
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<FormState>("idle");

  function validate() {
    const nextErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const value = values[field.name]?.trim() || "";
      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors[field.name] = "Enter a valid email address.";
      }
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setState("loading");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enquiryType, sourcePage, values })
      });
      if (!response.ok) throw new Error("Submission failed");
      setState("success");
      setValues(initialValues);
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-card bg-white p-6 shadow-soft md:p-8" noValidate>
      <input type="hidden" name="enquiryType" value={enquiryType} />
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.type === "textarea" ? "md:col-span-2" : ""}>
            <label htmlFor={`${sourcePage}-${field.name}`} className="mb-2 block text-sm font-extrabold text-near-black">
              {field.label}
              {field.required ? <span className="text-primary"> *</span> : null}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={`${sourcePage}-${field.name}`}
                className="min-h-32 w-full rounded-[18px] border border-line bg-cream px-4 py-3 outline-none focus:border-primary"
                value={values[field.name] || ""}
                placeholder={field.placeholder}
                onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
              />
            ) : field.type === "select" ? (
              <select
                id={`${sourcePage}-${field.name}`}
                className="min-h-12 w-full rounded-full border border-line bg-cream px-4 outline-none focus:border-primary"
                value={values[field.name] || ""}
                onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
              >
                <option value="">Select an option</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={`${sourcePage}-${field.name}`}
                type={field.type || "text"}
                className="min-h-12 w-full rounded-full border border-line bg-cream px-4 outline-none focus:border-primary"
                value={values[field.name] || ""}
                placeholder={field.placeholder}
                onChange={(event) => setValues((current) => ({ ...current, [field.name]: event.target.value }))}
              />
            )}
            {errors[field.name] ? <p className="mt-2 text-sm font-bold text-primary">{errors[field.name]}</p> : null}
          </div>
        ))}
      </div>
      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-6 min-h-12 rounded-full bg-primary px-7 py-3 text-sm font-extrabold text-white transition hover:bg-primary-deep disabled:cursor-wait disabled:opacity-70"
      >
        {state === "loading" ? "Sending..." : submitLabel}
      </button>
      {state === "success" ? (
        <p className="mt-4 rounded-[18px] bg-green-50 px-4 py-3 text-sm font-bold text-green-800">
          Enquiry captured in development mode. Connect an email, CRM, or sheets webhook for production delivery.
        </p>
      ) : null}
      {state === "error" ? <p className="mt-4 text-sm font-bold text-primary">Something went wrong. Please try again.</p> : null}
    </form>
  );
}
