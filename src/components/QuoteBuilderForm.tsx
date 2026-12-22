"use client";

import { FormEvent, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_OPTIONS } from "@/lib/site";
import { errorClass, fieldClass, labelClass } from "./formStyles";

const SIZES = ["Small yard (under 5,000 sq ft)", "Medium yard", "Large yard", "Not sure yet"];
const SCHEDULES = ["Weekly", "Bi-Weekly", "One-Time Project"] as const;

type QuoteForm = {
  name: string;
  address: string;
  phone: string;
  email: string;
  services: string[];
  size: string;
  schedule: string;
  notes: string;
};

const INITIAL: QuoteForm = {
  name: "",
  address: "",
  phone: "",
  email: "",
  services: [],
  size: SIZES[1],
  schedule: "Weekly",
  notes: "",
};

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function QuoteBuilderForm() {
  const [form, setForm] = useState<QuoteForm>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<QuoteForm | null>(null);

  function toggleService(service: string) {
    setForm((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
  }

  function validate(values: QuoteForm) {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (values.address.trim().length < 5) next.address = "Enter a property address or ZIP.";
    if (digits(values.phone).length < 10) next.phone = "Enter a 10-digit phone number.";
    if (!validEmail(values.email)) next.email = "Enter a valid email address.";
    if (values.services.length === 0) next.services = "Select at least one service.";
    if (!values.size) next.size = "Choose a property size.";
    if (!values.schedule) next.schedule = "Choose a preferred schedule.";
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(form);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-turf/10 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Instant confirmation</p>
        <h2 className="mt-2 font-heading text-3xl font-semibold">Your demonstration quote summary</h2>
        <p className="mt-3 text-muted">
          This confirmation stayed in your browser. No network request was sent. For a real
          quote, call{" "}
          <a href={PHONE_TEL} className="font-semibold text-turf underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-muted">Name</dt>
            <dd className="text-lg">{submitted.name}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Phone</dt>
            <dd className="text-lg">{submitted.phone}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Email</dt>
            <dd className="text-lg">{submitted.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Property</dt>
            <dd className="text-lg">{submitted.address}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm font-semibold text-muted">Services</dt>
            <dd className="text-lg">{submitted.services.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Property size</dt>
            <dd className="text-lg">{submitted.size}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">Preferred schedule</dt>
            <dd className="text-lg">{submitted.schedule}</dd>
          </div>
          {submitted.notes ? (
            <div className="sm:col-span-2">
              <dt className="text-sm font-semibold text-muted">Notes</dt>
              <dd className="text-lg">{submitted.notes}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-6 rounded-2xl bg-stone p-4 text-sm text-muted">
          <p className="font-semibold text-charcoal">Next steps</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Call {PHONE_DISPLAY} to confirm services, routing, and availability.</li>
            <li>Share the property address and the work you want completed.</li>
            <li>Ask the business to confirm hours, pricing, and any sample details shown here.</li>
          </ol>
        </div>
        <button
          type="button"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-turf px-5 font-semibold text-white"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL);
          }}
        >
          Build another demonstration quote
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-turf/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className={labelClass}>
          Name
          <input
            className={fieldClass}
            value={form.name}
            autoComplete="name"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          {errors.name ? <span className={errorClass}>{errors.name}</span> : null}
        </label>
        <label className={labelClass}>
          Phone
          <input
            className={fieldClass}
            type="tel"
            value={form.phone}
            autoComplete="tel"
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
          />
          {errors.phone ? <span className={errorClass}>{errors.phone}</span> : null}
        </label>
        <label className={`${labelClass} md:col-span-2`}>
          Property Address / ZIP
          <input
            className={fieldClass}
            value={form.address}
            autoComplete="street-address"
            onChange={(event) => setForm({ ...form, address: event.target.value })}
          />
          {errors.address ? <span className={errorClass}>{errors.address}</span> : null}
        </label>
        <label className={`${labelClass} md:col-span-2`}>
          Email
          <input
            className={fieldClass}
            type="email"
            value={form.email}
            autoComplete="email"
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
          {errors.email ? <span className={errorClass}>{errors.email}</span> : null}
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className={labelClass}>Service Needed</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((service) => (
            <label
              key={service}
              className="flex min-h-12 items-center gap-3 rounded-xl border border-turf/15 px-3"
            >
              <input
                type="checkbox"
                className="h-5 w-5 accent-turf"
                checked={form.services.includes(service)}
                onChange={() => toggleService(service)}
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
        {errors.services ? <p className={errorClass}>{errors.services}</p> : null}
      </fieldset>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className={labelClass}>
          Property Size
          <select
            className={fieldClass}
            value={form.size}
            onChange={(event) => setForm({ ...form, size: event.target.value })}
          >
            {SIZES.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Preferred Schedule
          <select
            className={fieldClass}
            value={form.schedule}
            onChange={(event) => setForm({ ...form, schedule: event.target.value })}
          >
            {SCHEDULES.map((schedule) => (
              <option key={schedule}>{schedule}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={`${labelClass} mt-5`}>
        Notes
        <textarea
          className={`${fieldClass} min-h-28 py-3`}
          value={form.notes}
          onChange={(event) => setForm({ ...form, notes: event.target.value })}
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-leaf font-semibold text-charcoal hover:bg-leaf-dark hover:text-white md:w-auto md:px-8"
      >
        Review My Quote Summary
      </button>
    </form>
  );
}
