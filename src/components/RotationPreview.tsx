import type { Player, Rotation, Team } from "@/types";
import { formatMoney } from "@/lib/formatters";

type RotationPreviewProps = {
  team: Team;
  roster: Player[];
  rotation: Rotation;
};

export function RotationPreview({ team, roster, rotation }: RotationPreviewProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">{team.name} Rotation Preview</h3>
          <p className="mt-1 text-sm text-slate-400">{roster.length} players in post-trade mock roster</p>
        </div>
        <span className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold text-white">{team.abbreviation}</span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-bold text-cyan-100">Projected Starting Five</div>
          <div className="mt-3 grid gap-2">
            {Object.entries(rotation.starters).map(([position, player]) => (
              <div key={position} className="flex items-center justify-between rounded-md bg-white/[0.055] px-3 py-2 text-sm">
                <span className="font-bold text-slate-200">{position}</span>
                <span className="text-slate-300">{player?.name ?? "Data unavailable"}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-black/20 p-4">
          <div className="text-sm font-bold text-cyan-100">Key Bench</div>
          <div className="mt-3 grid gap-2">
            {rotation.bench.slice(0, 7).map((player) => (
              <div key={player.id} className="flex items-center justify-between rounded-md bg-white/[0.055] px-3 py-2 text-sm">
                <span className="text-slate-200">{player.name}</span>
                <span className="text-slate-400">{formatMoney(player.salary)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
