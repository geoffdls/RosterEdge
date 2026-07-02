import type { Team, TradeWinnerResult } from "@/types";

type TradeWinnerCardProps = {
  result: TradeWinnerResult;
  teams: Team[];
};

export function TradeWinnerCard({ result, teams }: TradeWinnerCardProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-violet-200/80">Winner Meter</div>
          <h3 className="mt-2 text-2xl font-black text-white">Trade Winner Analysis</h3>
        </div>
        <span className="rounded-lg bg-violet-300/10 px-3 py-2 text-sm font-bold text-violet-100">
          {result.winnerTeamId ? `${teams.find((team) => team.id === result.winnerTeamId)?.abbreviation} edge` : "Balanced"}
        </span>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {result.teamScores.map((teamScore) => {
          const team = teams.find((item) => item.id === teamScore.teamId);
          return (
            <article key={teamScore.teamId} className="rounded-lg bg-black/20 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">{team?.name ?? teamScore.teamId}</h4>
                  <p className="mt-1 text-sm text-slate-400">{teamScore.label}</p>
                </div>
                <div className="text-3xl font-black text-cyan-200">{teamScore.score.toFixed(1)}</div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-cyan-300" style={{ width: `${teamScore.score * 10}%` }} />
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {teamScore.reasons.map((reason) => <li key={reason}>{reason}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-300">{result.summary}</p>
    </section>
  );
}
