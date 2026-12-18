import Link from "next/link";
import { LogOut } from "lucide-react";
import { logout } from "@/app/admin/actions";
import { LogoMark } from "@/components/ui/Logo";

const tabs = [
  { href: "/admin", label: "Messages", key: "messages" },
  { href: "/admin/reviews", label: "Reviews", key: "reviews" },
] as const;

export function AdminHeader({
  email,
  active,
  pendingReviews = 0,
}: {
  email: string;
  active: (typeof tabs)[number]["key"];
  pendingReviews?: number;
}) {
  return (
    <header className="border-b border-navy-100 bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="flex items-center" aria-label="Admin home">
            <LogoMark className="h-8 w-9" />
          </Link>
          <nav aria-label="Admin sections" className="flex gap-1">
            {tabs.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                aria-current={active === t.key ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${active === t.key ? "bg-navy-900 text-white" : "text-navy-800 hover:bg-navy-50"}`}
              >
                {t.label}
                {t.key === "reviews" && pendingReviews > 0 && (
                  <span className="rounded-full bg-sun-400 px-2 text-xs font-bold text-navy-950">
                    {pendingReviews}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden text-muted sm:inline">{email}</span>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-semibold hover:bg-navy-50"
            >
              <LogOut className="size-4" aria-hidden="true" /> Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function FilterLink({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-navy-900 text-white" : "bg-white text-navy-800 ring-1 ring-navy-100 hover:ring-brand-300"}`}
    >
      {label}
    </a>
  );
}
