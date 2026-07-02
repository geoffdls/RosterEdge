import type { FitAnalysis, Player, Team } from "@/types";
import { FitMeter } from "@/components/FitMeter";

type FitAnalysisCardProps = {
  fit: FitAnalysis;
  player: Player;
  team: Team;
};

const metricLabels: Record<keyof FitAnalysis["analyticsSummary"], string> = {
  scoringFit: "Scoring",
  shootingFit: "Shooting",
  defensiveFit: "Defense",
  playmakingFit: "Playmaking",
  contractFit: "Contract",
  timelineFit: "Timeline",
};

export function FitAnalysisCard({ fit, player, team }: FitAnalysisCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">{player.name} to {team.abbreviation}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{fit.summary}</p>
        </div>
        <FitMeter score={fit.fitScore} label={fit.fitLabel} />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-bold text-emerald-100">Strengths</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {fit.strengths.map((strength) => <li key={strength}>{strength}</li>)}
          </ul>
        </div>
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-bold text-amber-100">Concerns</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {fit.concerns.map((concern) => <li key={concern}>{concern}</li>)}
          </ul>
        </div>
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-bold text-cyan-100">Addresses</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {fit.addresses.length ? fit.addresses.map((item) => <span key={item} className="rounded-md bg-cyan-300/10 px-2 py-1 text-xs text-cyan-100">{item}</span>) : <span className="text-sm text-slate-500">No direct high-priority need match</span>}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(fit.analyticsSummary).map(([key, value]) => (
          <div key={key} className="rounded-lg bg-black/20 p-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{metricLabels[key as keyof FitAnalysis["analyticsSummary"]]}</span>
              <span>{value}/100</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-cyan-300" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
