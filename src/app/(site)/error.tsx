"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted">
        Please try again. If it keeps happening, email us and we&apos;ll help.
      </p>
      <button type="button" onClick={reset} className={buttonClasses("secondary", "md", "mt-8")}>
        <RotateCcw aria-hidden="true" /> Try again
      </button>
    </section>
  );
}
