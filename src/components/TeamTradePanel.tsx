import { getApronStatus } from "@/services/salaryDataService";
import type { Player, Team } from "@/types";
import { formatMoney } from "@/lib/formatters";
import { MetricPill } from "@/components/MetricPill";
import { PlayerCard } from "@/components/PlayerCard";

type TeamTradePanelProps = {
  label: string;
  team: Team;
  players: Player[];
  selectedPlayers: Player[];
  onTogglePlayer: (player: Player) => void;
};

export function TeamTradePanel({ label, team, players, selectedPlayers, onTogglePlayer }: TeamTradePanelProps) {
  const selectedIds = new Set(selectedPlayers.map((player) => player.id));

  return (
    <section className="rounded-lg border border-white/10 bg-slate-900/70 p-4 shadow-2xl shadow-black/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">{label}</div>
          <h2 className="mt-2 text-2xl font-bold text-white">{team.name}</h2>
          <p className="mt-1 text-sm text-slate-400">{team.conference} | {team.division}</p>
        </div>
        <div className="rounded-lg bg-white/10 px-3 py-2 text-lg font-black text-white">{team.abbreviation}</div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <MetricPill label="Payroll" value={formatMoney(team.payroll)} />
        <MetricPill label="Cap Space" value={formatMoney(team.capSpace)} tone={team.capSpace < 0 ? "warn" : "good"} />
        <MetricPill label="Apron" value={getApronStatus(team.id)} tone={team.payroll >= team.secondApron ? "bad" : "warn"} />
        <MetricPill label="Style" value={`${team.style.pace.toFixed(1)} pace`} tone="ai" />
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Roster</h3>
          <span className="text-xs text-slate-500">{selectedPlayers.length} selected</span>
        </div>
        <div className="grid gap-3">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} selected={selectedIds.has(player.id)} onToggle={onTogglePlayer} />
          ))}
        </div>
      </div>
    </section>
  );
}
