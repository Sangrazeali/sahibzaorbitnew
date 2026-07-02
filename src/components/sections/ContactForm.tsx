"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check } from "lucide-react";
import {
  BUDGET_OPTIONS,
  HELP_OPTIONS,
  contactSchema,
  type ContactInput,
} from "@/lib/contact-schema";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { buttonClasses } from "@/components/ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start rounded-card border border-line bg-surface p-8 shadow-card sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-accent">
          <Check size={24} />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink">
          Message sent.
        </h2>
        <p className="mt-2 leading-relaxed text-ink-muted">
          Thanks — we&rsquo;ve got it. We&rsquo;ll reply within one business day with
          honest next steps.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            placeholder="Your name"
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            placeholder="you@company.com"
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Company" htmlFor="company" optional className="mt-5">
        <Input
          id="company"
          autoComplete="organization"
          placeholder="Company name"
          {...register("company")}
        />
      </Field>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="What can we help with?" htmlFor="help" error={errors.help?.message}>
          <Select id="help" aria-invalid={!!errors.help} defaultValue="" {...register("help")}>
            <option value="" disabled>
              Select one
            </option>
            {HELP_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Budget range" htmlFor="budget" optional>
          <Select id="budget" defaultValue="" {...register("budget")}>
            <option value="">Prefer not to say</option>
            {BUDGET_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message} className="mt-5">
        <Textarea
          id="message"
          aria-invalid={!!errors.message}
          placeholder="Tell us what you're building, where you are with it, and what success looks like."
          {...register("message")}
        />
      </Field>

      {status === "error" && (
        <p className="mt-4 text-sm text-accent-2-ink" role="alert">
          Something went wrong sending that. Email us at hello@softbuilders.com and
          we&rsquo;ll pick it up.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={buttonClasses("accentSolid", "lg", "mt-7 w-full sm:w-auto")}
      >
        {isSubmitting ? "Sending…" : "Send message"}
        {!isSubmitting && <ArrowRight size={18} />}
      </button>
    </form>
  );
}
