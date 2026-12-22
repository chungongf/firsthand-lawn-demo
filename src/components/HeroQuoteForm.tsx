"use client";

import { FormEvent, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, SERVICE_OPTIONS } from "@/lib/site";
import { errorClass, fieldClass, labelClass } from "./formStyles";

type FormState = {
  name: string;
  address: string;
  phone: string;
  service: string;
};

const INITIAL: FormState = {
  name: "",
  address: "",
  phone: "",
  service: SERVICE_OPTIONS[0],
};

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function HeroQuoteForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function validate(values: FormState) {
    const next: Partial<FormState> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (values.address.trim().length < 5) next.address = "Enter a property address or ZIP.";
    if (digits(values.phone).length < 10) next.phone = "Enter a 10-digit phone number.";
    if (!values.service) next.service = "Choose a service.";
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(form);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-6 text-charcoal shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Demonstration confirmation</p>
        <h2 className="mt-2 font-heading text-2xl font-semibold">Quote request captured on this page</h2>
        <p className="mt-3 text-muted">
          This is a demonstration concept. No information was sent to a server. Real visitors
          should call{" "}
          <a href={PHONE_TEL} className="font-semibold text-turf underline">
            {PHONE_DISPLAY}
          </a>{" "}
          to request lawn care from Firsthand Lawn and Landscape, LLC.
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="font-semibold">Name</dt>
            <dd>{submitted.name}</dd>
          </div>
          <div>
            <dt className="font-semibold">Property</dt>
            <dd>{submitted.address}</dd>
          </div>
          <div>
            <dt className="font-semibold">Phone</dt>
            <dd>{submitted.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold">Service</dt>
            <dd>{submitted.service}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-turf font-semibold text-white"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL);
          }}
        >
          Start another demonstration quote
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-white p-5 text-charcoal shadow-xl sm:p-6"
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Free quote</p>
      <h2 className="mt-1 font-heading text-2xl font-semibold">Get a Free Lawn Care Quote</h2>
      <p className="mt-2 text-sm text-muted">
        Client-side demonstration form. Nothing is posted to a server.
      </p>
      <div className="mt-4 space-y-3">
        <label className={labelClass}>
          Name
          <input
            className={fieldClass}
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
          {errors.name ? <span className={errorClass}>{errors.name}</span> : null}
        </label>
        <label className={labelClass}>
          Property Address / ZIP
          <input
            className={fieldClass}
            name="address"
            autoComplete="street-address"
            value={form.address}
            onChange={(event) => setForm({ ...form, address: event.target.value })}
          />
          {errors.address ? <span className={errorClass}>{errors.address}</span> : null}
        </label>
        <label className={labelClass}>
          Phone
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
          />
          {errors.phone ? <span className={errorClass}>{errors.phone}</span> : null}
        </label>
        <label className={labelClass}>
          Service Needed
          <select
            className={fieldClass}
            name="service"
            value={form.service}
            onChange={(event) => setForm({ ...form, service: event.target.value })}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-leaf font-semibold text-charcoal hover:bg-leaf-dark hover:text-white"
      >
        Request My Free Quote
      </button>
    </form>
  );
}
