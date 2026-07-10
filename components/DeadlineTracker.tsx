import { getUpcomingDeadlines } from "@/lib/deadlines";
import { topicBadgeLabel } from "@/lib/topics";

export function DeadlineTracker() {
  const deadlines = getUpcomingDeadlines();
  if (deadlines.length === 0) return null;

  return (
    <section className="border-t border-gray-100 bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="font-display text-4xl font-bold text-gray-900">
            Regulation deadline tracker
          </h2>
          <p className="max-w-2xl text-lg text-gray-500">
            Upcoming EU and UK dates that affect online businesses — each one linked to the
            official legal text, not a summary of a summary.
          </p>
        </div>

        <ol className="grid gap-4">
          {deadlines.map((deadline, i) => {
            const nearest = i === 0;
            const date = new Date(deadline.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            return (
              <li
                key={deadline.date + deadline.title}
                className={`rounded-xl border bg-white p-6 sm:p-7 ${
                  nearest
                    ? "border-[#F5C518]/60 shadow-[0_0_0_1px_#F5C51820]"
                    : "border-gray-200"
                }`}
              >
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <time dateTime={deadline.date} className="text-sm font-semibold text-gray-900">
                    {date}
                  </time>
                  {nearest && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-900"
                      style={{ background: "#F5C518" }}
                    >
                      Next up
                    </span>
                  )}
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600">
                    {topicBadgeLabel(deadline.pillar)}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-xl font-bold text-gray-900">
                  {deadline.title}
                </h3>
                <p className="mb-4 max-w-3xl text-base leading-relaxed text-gray-500">
                  {deadline.description}
                </p>
                <a
                  href={deadline.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  Official source ↗
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
