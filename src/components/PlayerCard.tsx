import type { Player } from "@/types";
import { formatMoney } from "@/lib/formatters";

type PlayerCardProps = {
  player: Player;
  selected: boolean;
  onToggle: (player: Player) => void;
};

export function PlayerCard({ player, selected, onToggle }: PlayerCardProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(player)}
      className={`w-full rounded-lg border p-4 text-left transition ${
        selected
          ? "border-cyan-300/60 bg-cyan-300/10 shadow-lg shadow-cyan-950/40"
          : "border-white/10 bg-white/[0.045] hover:border-white/25 hover:bg-white/[0.075]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold text-white">{player.name}</div>
          <div className="mt-1 text-xs text-slate-400">
            {player.position} | Age {player.age} | {player.role}
          </div>
        </div>
        <span className="rounded-md bg-slate-950/70 px-2 py-1 text-xs font-bold text-cyan-100">
          {player.valueScore}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <span className="rounded-md bg-black/20 px-2 py-2 text-slate-300">{formatMoney(player.salary)}</span>
        <span className="rounded-md bg-black/20 px-2 py-2 text-slate-300">{player.pointsPerGame.toFixed(1)} PPG</span>
        <span className="rounded-md bg-black/20 px-2 py-2 text-slate-300">{player.threePointPercentage.toFixed(1)}% 3P</span>
      </div>
    </button>
  );
}
