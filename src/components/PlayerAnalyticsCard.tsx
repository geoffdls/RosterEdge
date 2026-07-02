import type { Player } from "@/types";
import { getPlayerBadges } from "@/lib/fitAnalysis";
import { formatMoney, formatPercent } from "@/lib/formatters";

type PlayerAnalyticsCardProps = {
  player: Player;
};

export function PlayerAnalyticsCard({ player }: PlayerAnalyticsCardProps) {
  const metrics = [
    ["Age", String(player.age)],
    ["Salary", formatMoney(player.salary)],
    ["PPG", player.pointsPerGame.toFixed(1)],
    ["RPG", player.reboundsPerGame.toFixed(1)],
    ["APG", player.assistsPerGame.toFixed(1)],
    ["FG", formatPercent(player.fieldGoalPercentage)],
    ["3P", formatPercent(player.threePointPercentage)],
    ["FT", formatPercent(player.freeThrowPercentage)],
    ["Usage", player.usageRate ? `${player.usageRate.toFixed(1)}%` : "Data unavailable"],
    ["Def Rtg", player.defensiveRating ? player.defensiveRating.toFixed(1) : "Data unavailable"],
    ["Value", String(player.valueScore)],
    ["Years", String(player.contractYearsRemaining)],
  ];

  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.055] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-bold text-white">{player.name}</h4>
          <p className="mt-1 text-sm text-slate-400">{player.position} | {player.role}</p>
        </div>
        <span className="rounded-md bg-cyan-300/10 px-2 py-1 text-xs font-bold text-cyan-100">{player.valueScore}</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {metrics.map(([label, value]) => (
          <div key={label} className="rounded-md bg-black/20 px-2 py-2">
            <div className="text-[0.65rem] uppercase tracking-[0.14em] text-slate-500">{label}</div>
            <div className="mt-1 text-xs font-bold text-slate-200">{value}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {getPlayerBadges(player).map((badge) => (
          <span key={badge} className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-200">{badge}</span>
        ))}
      </div>
    </article>
  );
}
