import type { Team, TradeValidationResult } from "@/types";
import { formatMoney } from "@/lib/formatters";
import { MetricPill } from "@/components/MetricPill";

type TradeValidationCardProps = {
  result: TradeValidationResult;
  teams: Team[];
};

export function TradeValidationCard({ result, teams }: TradeValidationCardProps) {
  const tone = result.status === "Passed" ? "good" : result.status === "Failed" ? "bad" : "warn";
  const title = result.status === "Failed" ? "Trade Failed" : result.status === "Warning" ? "Trade Passed With Warnings" : "Trade Passed";

  return (
    <section className={`rounded-lg border p-5 ${tone === "good" ? "border-emerald-300/20 bg-emerald-400/10" : tone === "bad" ? "border-rose-300/20 bg-rose-400/10" : "border-amber-300/20 bg-amber-400/10"}`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">Financial Validation</div>
          <h3 className="mt-2 text-2xl font-black text-white">{title}</h3>
        </div>
        <span className="w-fit rounded-lg bg-black/25 px-3 py-2 text-sm font-bold text-white">{result.status}</span>
      </div>

      <div className="mt-5 grid gap-2 md:grid-cols-2">
        {result.salarySummary.map((summary) => {
          const team = teams.find((item) => item.id === summary.teamId);
          return (
            <MetricPill
              key={summary.teamId}
              label={team?.abbreviation ?? summary.teamId}
              value={`${formatMoney(summary.outgoingSalary)} out / ${formatMoney(summary.incomingSalary)} in (${formatMoney(summary.netChange)})`}
              tone={summary.netChange > 0 ? "warn" : "good"}
            />
          );
        })}
      </div>

      <div className="mt-5 space-y-3 text-sm leading-6 text-slate-100">
        {result.reasons.map((reason) => (
          <p key={reason}>{reason}</p>
        ))}
      </div>

      {result.capWarnings.length > 0 && (
        <div className="mt-5 rounded-lg border border-amber-300/20 bg-black/20 p-4">
          <div className="text-sm font-bold text-amber-100">Cap and fairness warnings</div>
          <ul className="mt-3 space-y-2 text-sm text-amber-50/90">
            {result.capWarnings.map((warning) => <li key={warning}>{warning}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
