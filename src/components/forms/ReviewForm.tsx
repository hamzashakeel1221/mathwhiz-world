"use client";

import { startTransition, useActionState, useState } from "react";
import { BadgeCheck, CheckCircle2, Loader2, MessageSquare, Send, Star, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { sendReview, type ReviewState } from "@/app/(site)/success-stories/actions";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const initial: ReviewState = { ok: null };

const inputCls = (invalid: boolean) =>
  cn(
    "w-full rounded-xl border bg-white py-3 pr-4 pl-12 text-[15px] text-navy-950 shadow-sm transition-colors outline-none placeholder:text-navy-600/60 focus:border-brand-500 focus:ring-4 focus:ring-brand-100",
    invalid ? "border-red-400" : "border-navy-200",
  );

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

export function ReviewForm() {
  const [state, action, pending] = useActionState(sendReview, initial);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const errors = state.ok === false && state.reason === "invalid" ? state.errors : {};

  if (state.ok === true) {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Thank you for your review!</h3>
        <p className="mt-2 max-w-sm text-muted">
          It will appear on this page once it has been approved.
        </p>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form
      action={action}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      noValidate
      className="space-y-5"
    >
      <fieldset>
        <legend className="mb-1.5 block text-sm font-semibold text-navy-900">Your Rating</legend>
        <div
          className="flex gap-1"
          onMouseLeave={() => setHover(0)}
          aria-describedby={errors.rating ? "rating-error" : undefined}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer" onMouseEnter={() => setHover(n)}>
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="peer sr-only"
              />
              <span className="sr-only">
                {n} star{n > 1 ? "s" : ""}
              </span>
              <Star
                aria-hidden="true"
                className={cn(
                  "size-8 rounded transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-400",
                  n <= shown ? "fill-sun-400 text-sun-400" : "text-navy-200",
                )}
              />
            </label>
          ))}
        </div>
        {errors.rating && (
          <p id="rating-error" className="mt-1.5 text-sm font-medium text-red-700" role="alert">
            {errors.rating}
          </p>
        )}
      </fieldset>

      <Field id="review-name" label="Your Name" icon={User} error={errors.name}>
        <input
          id="review-name"
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          placeholder="e.g. Ayesha Khan"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "review-name-error" : undefined}
          className={inputCls(Boolean(errors.name))}
        />
      </Field>
      <Field id="review-role" label="You are (optional)" icon={BadgeCheck} error={errors.role}>
        <input
          id="review-role"
          name="role"
          maxLength={80}
          placeholder="e.g. Parent of an IGCSE student"
          className={inputCls(Boolean(errors.role))}
        />
      </Field>
      <Field id="review-message" label="Your Review" icon={MessageSquare} error={errors.message}>
        <textarea
          id="review-message"
          name="message"
          required
          rows={4}
          maxLength={1000}
          placeholder="How has learning with MathWhiz World Academy helped you?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "review-message-error" : undefined}
          className={cn(inputCls(Boolean(errors.message)), "resize-y")}
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="review-website">Website</label>
        <input id="review-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite">
        {state.ok === false && state.reason === "rate_limited" && (
          <p className="rounded-xl bg-sun-300/25 px-4 py-3 text-sm font-medium text-navy-900">
            You&apos;ve already sent a review recently. Please try again later.
          </p>
        )}
        {state.ok === false && state.reason === "server_error" && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            Sorry, something went wrong on our side. Please try again later.
          </p>
        )}
      </div>

      <button type="submit" disabled={pending} className={buttonClasses("primary", "lg", "w-full")}>
        {pending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Send aria-hidden="true" />
        )}
        {pending ? "Sending…" : "Submit Review"}
      </button>
    </form>
  );
}
