import { Home } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page doesn&apos;t add up</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for has moved or never existed.
      </p>
      <LinkButton href="/" variant="secondary" className="mt-8">
        <Home aria-hidden="true" /> Back to home
      </LinkButton>
    </section>
  );
}
