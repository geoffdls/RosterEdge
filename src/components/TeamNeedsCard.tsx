import { teamNeeds } from "@/data/teamNeeds";
import type { FitAnalysis, Team } from "@/types";

type TeamNeedsCardProps = {
  team: Team;
  fits: FitAnalysis[];
};

const labels: Record<string, string> = {
  wingDefense: "Wing defense",
  shooting: "Shooting",
  rimProtection: "Rim protection",
  secondaryScoring: "Secondary scoring",
  playmaking: "Playmaking",
  rebounding: "Rebounding",
  salaryFlexibility: "Salary flexibility",
};

function needLevel(value: number) {
  if (value >= 8) return "High";
  if (value >= 5) return "Medium";
  return "Low";
}

export function TeamNeedsCard({ team, fits }: TeamNeedsCardProps) {
  const needs = teamNeeds.find((need) => need.teamId === team.id)?.needs;

  if (!needs) {
    return null;
  }

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <h3 className="text-lg font-bold text-white">{team.name} Team Needs</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {Object.entries(needs).map(([key, value]) => (
          <div key={key} className="rounded-lg bg-black/20 p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">{labels[key]}</span>
              <span className="font-bold text-white">{needLevel(value)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-violet-300" style={{ width: `${value * 10}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-black/20 p-4">
        <div className="text-sm font-bold text-cyan-100">Incoming players address</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.from(new Set(fits.flatMap((fit) => fit.addresses))).map((item) => (
            <span key={item} className="rounded-md bg-cyan-300/10 px-2 py-1 text-xs text-cyan-100">{item}</span>
          ))}
          {!fits.some((fit) => fit.addresses.length) && <span className="text-sm text-slate-500">No major match found</span>}
        </div>
      </div>
    </section>
  );
}
