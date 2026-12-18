import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { Inbox, LogOut, Mail, Trash2 } from "lucide-react";
import { getDb, schema } from "@/db";
import { messageStatuses, type MessageStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { interestLabels, interests } from "@/lib/validation";
import { LogoMark } from "@/components/ui/Logo";
import { deleteMessage, logout, setMessageStatus } from "../actions";

export const dynamic = "force-dynamic";

const statusStyles: Record<MessageStatus, string> = {
  new: "bg-sun-300/40 text-navy-950",
  contacted: "bg-brand-100 text-brand-700",
  closed: "bg-navy-100 text-navy-700",
};

function interestLabel(v: string) {
  return (interests as readonly string[]).includes(v)
    ? interestLabels[v as (typeof interests)[number]]
    : v;
}

export default async function AdminInbox({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await requireAdmin();
  const { status: rawStatus } = await searchParams;
  const status = messageStatuses.find((s) => s === rawStatus);

  const db = getDb();
  const [messages, counts] = await Promise.all([
    db
      .select()
      .from(schema.contactMessages)
      .where(status ? eq(schema.contactMessages.status, status) : undefined)
      .orderBy(desc(schema.contactMessages.createdAt))
      .limit(200),
    db
      .select({ status: schema.contactMessages.status, n: count() })
      .from(schema.contactMessages)
      .groupBy(schema.contactMessages.status),
  ]);
  const countOf = (s: MessageStatus) => counts.find((c) => c.status === s)?.n ?? 0;
  const total = counts.reduce((a, c) => a + c.n, 0);

  return (
    <div>
      <header className="border-b border-navy-100 bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-3 font-display font-bold text-navy-900"
          >
            <LogoMark className="h-8 w-9" /> Inbox
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-muted sm:inline">{user.email}</span>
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

      <main className="container-page py-10">
        <h1 className="flex items-center gap-3 text-2xl font-bold">
          <Inbox className="size-6 text-brand-600" aria-hidden="true" /> Messages
        </h1>
        <nav aria-label="Filter by status" className="mt-6 flex flex-wrap gap-2">
          <FilterLink href="/admin" active={!status} label={`All (${total})`} />
          {messageStatuses.map((s) => (
            <FilterLink
              key={s}
              href={`/admin?status=${s}`}
              active={status === s}
              label={`${s[0]?.toUpperCase()}${s.slice(1)} (${countOf(s)})`}
            />
          ))}
        </nav>

        {messages.length === 0 ? (
          <p className="mt-10 rounded-2xl bg-white p-10 text-center text-muted ring-1 ring-navy-100">
            No messages here yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {messages.map((m) => (
              <li key={m.id} className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-navy-900">{m.name}</p>
                    <a
                      href={`mailto:${m.email}`}
                      className="inline-flex items-center gap-1.5 text-sm text-brand-700 hover:underline"
                    >
                      <Mail className="size-4" aria-hidden="true" /> {m.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={`rounded-full px-3 py-1 font-semibold capitalize ${statusStyles[m.status]}`}
                    >
                      {m.status}
                    </span>
                    <time dateTime={m.createdAt.toISOString()} className="text-muted">
                      {formatDate(m.createdAt)} UTC
                    </time>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold text-navy-700">
                  {interestLabel(m.interest)}
                </p>
                <p className="mt-2 text-[15px] whitespace-pre-line text-navy-900">{m.message}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-4">
                  {messageStatuses
                    .filter((s) => s !== m.status)
                    .map((s) => (
                      <form key={s} action={setMessageStatus}>
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="status" value={s} />
                        <button
                          type="submit"
                          className="rounded-full border border-navy-200 px-3 py-1.5 text-sm font-semibold capitalize hover:border-brand-400 hover:text-brand-700"
                        >
                          Mark {s}
                        </button>
                      </form>
                    ))}
                  <form action={deleteMessage} className="ml-auto">
                    <input type="hidden" name="id" value={m.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="size-4" aria-hidden="true" /> Delete
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

function FilterLink({ href, active, label }: { href: string; active: boolean; label: string }) {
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
