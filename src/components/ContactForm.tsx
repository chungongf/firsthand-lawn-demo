"use client";

import { FormEvent, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { errorClass, fieldClass, labelClass } from "./formStyles";

type ContactState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const INITIAL: ContactState = { name: "", phone: "", email: "", message: "" };

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const [form, setForm] = useState<ContactState>(INITIAL);
  const [errors, setErrors] = useState<Partial<ContactState>>({});
  const [submitted, setSubmitted] = useState<ContactState | null>(null);

  function validate(values: ContactState) {
    const next: Partial<ContactState> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (digits(values.phone).length < 10) next.phone = "Enter a 10-digit phone number.";
    if (!validEmail(values.email)) next.email = "Enter a valid email address.";
    if (values.message.trim().length < 8) next.message = "Tell us how we can help.";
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
      <div className="rounded-3xl border border-turf/10 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Message preview</p>
        <h2 className="mt-2 font-heading text-2xl font-semibold">Inquiry saved on this page only</h2>
        <p className="mt-3 text-muted">
          This is a demonstration concept, so the form did not send a network request. Real
          visitors should call{" "}
          <a href={PHONE_TEL} className="font-semibold text-turf underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="font-semibold">Name</dt>
            <dd>{submitted.name}</dd>
          </div>
          <div>
            <dt className="font-semibold">Phone</dt>
            <dd>{submitted.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold">Email</dt>
            <dd>{submitted.email}</dd>
          </div>
          <div>
            <dt className="font-semibold">Message</dt>
            <dd>{submitted.message}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-turf px-5 font-semibold text-white"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL);
          }}
        >
          Write another demonstration message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-turf/10 bg-white p-6 shadow-sm">
      <h2 className="font-heading text-2xl font-semibold">Send a demonstration inquiry</h2>
      <p className="mt-2 text-sm text-muted">
        Four fields, client-side validation, and an on-screen confirmation. No POST request.
      </p>
      <div className="mt-4 space-y-3">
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
        <label className={labelClass}>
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
        <label className={labelClass}>
          Message / Service Needed
          <textarea
            className={`${fieldClass} min-h-28 py-3`}
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
          {errors.message ? <span className={errorClass}>{errors.message}</span> : null}
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-leaf font-semibold text-charcoal hover:bg-leaf-dark hover:text-white"
      >
        Show Confirmation
      </button>
    </form>
  );
}
