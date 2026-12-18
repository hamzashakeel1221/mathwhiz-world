import { count, desc, eq } from "drizzle-orm";
import { Check, EyeOff, Star, Trash2, X } from "lucide-react";
import { getDb, schema } from "@/db";
import { reviewStatuses, type ReviewStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { AdminHeader, FilterLink } from "@/components/admin/AdminHeader";
import { deleteReview, setReviewStatus } from "../../actions";

export const dynamic = "force-dynamic";

const statusStyles: Record<ReviewStatus, string> = {
  pending: "bg-sun-300/40 text-navy-950",
  approved: "bg-brand-100 text-brand-700",
  rejected: "bg-navy-100 text-navy-700",
};

const actionsFor: Record<
  ReviewStatus,
  { status: ReviewStatus; label: string; icon: typeof Check }[]
> = {
  pending: [
    { status: "approved", label: "Approve", icon: Check },
    { status: "rejected", label: "Reject", icon: X },
  ],
  approved: [{ status: "rejected", label: "Hide from site", icon: EyeOff }],
  rejected: [{ status: "approved", label: "Approve", icon: Check }],
};

export default async function AdminReviews({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await requireAdmin();
  const { status: rawStatus } = await searchParams;
  const status = reviewStatuses.find((s) => s === rawStatus);

  const db = getDb();
  const [rows, counts] = await Promise.all([
    db
      .select()
      .from(schema.reviews)
      .where(status ? eq(schema.reviews.status, status) : undefined)
      .orderBy(desc(schema.reviews.createdAt))
      .limit(200),
    db
      .select({ status: schema.reviews.status, n: count() })
      .from(schema.reviews)
      .groupBy(schema.reviews.status),
  ]);
  const countOf = (s: ReviewStatus) => counts.find((c) => c.status === s)?.n ?? 0;
  const total = counts.reduce((a, c) => a + c.n, 0);

  return (
    <div>
      <AdminHeader email={user.email} active="reviews" pendingReviews={countOf("pending")} />

      <main className="container-page py-10">
        <h1 className="flex items-center gap-3 text-2xl font-bold">
          <Star className="size-6 text-sun-500" aria-hidden="true" /> Reviews
        </h1>
        <p className="mt-1 text-sm text-muted">
          Only approved reviews are shown on the Success Stories page.
        </p>
        <nav aria-label="Filter by status" className="mt-6 flex flex-wrap gap-2">
          <FilterLink href="/admin/reviews" active={!status} label={`All (${total})`} />
          {reviewStatuses.map((s) => (
            <FilterLink
              key={s}
              href={`/admin/reviews?status=${s}`}
              active={status === s}
              label={`${s[0]?.toUpperCase()}${s.slice(1)} (${countOf(s)})`}
            />
          ))}
        </nav>

        {rows.length === 0 ? (
          <p className="mt-10 rounded-2xl bg-white p-10 text-center text-muted ring-1 ring-navy-100">
            No reviews here yet.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {rows.map((r) => (
              <li key={r.id} className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-navy-900">{r.name}</p>
                    {r.role && <p className="text-sm text-muted">{r.role}</p>}
                    <div
                      className="mt-1 flex gap-0.5 text-sun-400"
                      role="img"
                      aria-label={`Rated ${r.rating} out of 5`}
                    >
                      {Array.from({ length: 5 }, (_, k) => (
                        <Star
                          key={k}
                          className={k < r.rating ? "size-4 fill-current" : "size-4 text-navy-200"}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={`rounded-full px-3 py-1 font-semibold capitalize ${statusStyles[r.status]}`}
                    >
                      {r.status}
                    </span>
                    <time dateTime={r.createdAt.toISOString()} className="text-muted">
                      {formatDate(r.createdAt)} UTC
                    </time>
                  </div>
                </div>
                <p className="mt-3 text-[15px] break-words whitespace-pre-line text-navy-900">
                  {r.message}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-4">
                  {actionsFor[r.status].map((a) => {
                    const Icon = a.icon;
                    return (
                      <form key={a.status} action={setReviewStatus}>
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="status" value={a.status} />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 px-3 py-1.5 text-sm font-semibold hover:border-brand-400 hover:text-brand-700"
                        >
                          <Icon className="size-4" aria-hidden="true" /> {a.label}
                        </button>
                      </form>
                    );
                  })}
                  <form action={deleteReview} className="ml-auto">
                    <input type="hidden" name="id" value={r.id} />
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
