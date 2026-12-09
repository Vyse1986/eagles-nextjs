"use client";

import { useState } from "react";
import { cn } from "@/lib/format";

export interface ContactValues {
  firstName: string;
  lastName: string;
  email: string;
  comments: string;
}

type Errors = Partial<Record<keyof ContactValues, string>>;

const empty: ContactValues = { firstName: "", lastName: "", email: "", comments: "" };

export function validateContact(values: ContactValues): Errors {
  const errors: Errors = {};
  if (!values.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.comments.trim().length < 10) errors.comments = "Please write at least 10 characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  const update = (field: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    // This is a static site with no backend, so the message is acknowledged locally.
    setSubmitted(values);
    setValues(empty);
  };

  if (submitted) {
    return (
      <div role="status" className="rounded-sm border-l-4 border-kelly bg-white p-6 shadow-sm">
        <h2 className="text-2xl">Thanks, {submitted.firstName}!</h2>
        <p className="mt-2 text-zinc-700">
          Your message was received. We&apos;ll reply to <strong>{submitted.email}</strong>. Fly, Eagles, Fly!
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-4 font-display font-semibold tracking-widest text-midnight uppercase hover:text-kelly"
        >
          Send another message →
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onReset={() => {
        setValues(empty);
        setErrors({});
      }}
      className="grid gap-5 rounded-sm bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:grid-cols-2"
    >
      <Field id="firstName" label="First name" error={errors.firstName}>
        <input
          id="firstName"
          name="firstName"
          autoComplete="given-name"
          placeholder="Jeffrey"
          value={values.firstName}
          onChange={update("firstName")}
          {...aria("firstName", errors)}
          className={inputClass(errors.firstName)}
        />
      </Field>
      <Field id="lastName" label="Last name" error={errors.lastName}>
        <input
          id="lastName"
          name="lastName"
          autoComplete="family-name"
          placeholder="Lurie"
          value={values.lastName}
          onChange={update("lastName")}
          {...aria("lastName", errors)}
          className={inputClass(errors.lastName)}
        />
      </Field>
      <Field id="email" label="Email address" error={errors.email} className="sm:col-span-2">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="swoop@example.com"
          value={values.email}
          onChange={update("email")}
          {...aria("email", errors)}
          className={inputClass(errors.email)}
        />
      </Field>
      <Field id="comments" label="Comments" error={errors.comments} className="sm:col-span-2">
        <textarea
          id="comments"
          name="comments"
          rows={6}
          placeholder="Tell us why you're reaching out and how we can help."
          value={values.comments}
          onChange={update("comments")}
          {...aria("comments", errors)}
          className={inputClass(errors.comments)}
        />
      </Field>
      <div className="flex gap-3 sm:col-span-2">
        <button
          type="submit"
          className="rounded-sm bg-midnight px-6 py-2.5 font-display text-lg font-semibold tracking-widest text-white uppercase hover:bg-midnight-dark"
        >
          Submit
        </button>
        <button
          type="reset"
          className="rounded-sm px-6 py-2.5 font-display text-lg font-semibold tracking-widest text-zinc-600 uppercase ring-1 ring-zinc-300 hover:bg-zinc-50"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

function aria(field: keyof ContactValues, errors: Errors) {
  return {
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  };
}

function inputClass(error?: string) {
  return cn(
    "mt-1 w-full rounded-sm border-0 px-3 py-2 ring-1 focus:ring-2",
    error ? "ring-red-500 focus:ring-red-500" : "ring-zinc-300 focus:ring-midnight",
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-display text-sm font-semibold tracking-widest text-zinc-700 uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
