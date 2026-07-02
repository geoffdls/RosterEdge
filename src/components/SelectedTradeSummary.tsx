import type { Player, Team } from "@/types";
import { formatMoney, sumSalary } from "@/lib/formatters";

type SelectedTradeSummaryProps = {
  teamA: Team;
  teamB: Team;
  teamAOutgoing: Player[];
  teamBOutgoing: Player[];
  onRemove: (teamId: string, player: Player) => void;
};

function PlayerChip({ teamId, player, onRemove }: { teamId: string; player: Player; onRemove: (teamId: string, player: Player) => void }) {
  return (
    <button
      type="button"
      onClick={() => onRemove(teamId, player)}
      className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-left text-sm text-slate-200 transition hover:border-rose-300/40 hover:text-white"
    >
      {player.name}
      <span className="ml-2 text-xs text-slate-400">{formatMoney(player.salary)}</span>
    </button>
  );
}

export function SelectedTradeSummary({ teamA, teamB, teamAOutgoing, teamBOutgoing, onRemove }: SelectedTradeSummaryProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">Trade Summary</h3>
          <p className="mt-1 text-sm text-slate-400">Selected players can be removed before running the analysis.</p>
        </div>
        <div className="text-sm text-slate-300">
          Total salary moved: {formatMoney(sumSalary(teamAOutgoing) + sumSalary(teamBOutgoing))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-semibold text-cyan-100">{teamB.name} receives</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {teamAOutgoing.length ? teamAOutgoing.map((player) => <PlayerChip key={player.id} teamId={teamA.id} player={player} onRemove={onRemove} />) : <span className="text-sm text-slate-500">No players selected</span>}
          </div>
        </div>
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-semibold text-cyan-100">{teamA.name} receives</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {teamBOutgoing.length ? teamBOutgoing.map((player) => <PlayerChip key={player.id} teamId={teamB.id} player={player} onRemove={onRemove} />) : <span className="text-sm text-slate-500">No players selected</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
