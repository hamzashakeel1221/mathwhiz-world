"use client";

import { startTransition, useActionState, useRef, useEffect } from "react";
import {
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/(site)/contact/actions";
import { interests, interestLabels } from "@/lib/validation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const initial: ContactState = { ok: null };

function Field({
  id,
  label,
  icon: Icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute top-3.5 left-4 size-5 text-navy-600"
          aria-hidden="true"
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (invalid: boolean) =>
  cn(
    "w-full rounded-xl border bg-white py-3 pr-4 pl-12 text-[15px] text-navy-950 shadow-sm transition-colors outline-none placeholder:text-navy-600/60 focus:border-brand-500 focus:ring-4 focus:ring-brand-100",
    invalid ? "border-red-400" : "border-navy-200",
  );

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const errors = state.ok === false && state.reason === "invalid" ? state.errors : {};

  useEffect(() => {
    if (state.ok === true) formRef.current?.reset();
  }, [state]);

  if (state.ok === true) {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Thank you! Your message is on its way.</h3>
        <p className="mt-2 max-w-sm text-muted">We&apos;ll reply by email, usually within a day.</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={(e) => {
        // Submit through the action without React's automatic form reset,
        // so visitors keep what they typed when validation fails.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      noValidate
      className="space-y-5"
      aria-describedby="form-status"
    >
      <Field id="name" label="Your Name" icon={User} error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          placeholder="e.g. Ayesha Khan"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputCls(Boolean(errors.name))}
        />
      </Field>
      <Field id="email" label="Your Email" icon={Mail} error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={160}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputCls(Boolean(errors.email))}
        />
      </Field>
      <Field
        id="interest"
        label="Select Your Interest"
        icon={GraduationCap}
        error={errors.interest}
      >
        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? "interest-error" : undefined}
          className={cn(inputCls(Boolean(errors.interest)), "appearance-none")}
        >
          <option value="" disabled>
            Choose one…
          </option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {interestLabels[i]}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-3.5 right-4 size-5 text-navy-600"
          aria-hidden="true"
        />
      </Field>
      <Field id="message" label="Your Message" icon={MessageSquare} error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder="Tell us the student's year, curriculum and what they need help with."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputCls(Boolean(errors.message)), "resize-y")}
        />
      </Field>

      {/* Honeypot for bots. Hidden from people and assistive tech. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="form-status" aria-live="polite">
        {state.ok === false && state.reason === "rate_limited" && (
          <p className="rounded-xl bg-sun-300/25 px-4 py-3 text-sm font-medium text-navy-900">
            You&apos;ve sent a few messages already. Please wait a few minutes, or email us
            directly.
          </p>
        )}
        {state.ok === false && state.reason === "server_error" && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            Sorry, something went wrong on our side. Please try again, or email us directly.
          </p>
        )}
      </div>

      <button type="submit" disabled={pending} className={buttonClasses("primary", "lg", "w-full")}>
        {pending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Send aria-hidden="true" />
        )}
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
