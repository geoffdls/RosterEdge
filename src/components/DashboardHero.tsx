import { FeatureCard } from "@/components/FeatureCard";

const features = [
  ["Trade Validation", "Check simplified salary matching, net payroll, and pass/fail reasons."],
  ["Salary Cap Logic", "Surface tax, first apron, and second apron pressure before you commit."],
  ["AI Fit Meter", "Score every incoming player against roster needs, role, contract, and timeline."],
  ["Team Need Match", "See which roster gaps each player actually solves."],
  ["Trade Winner Analysis", "Compare value, fit, star power, and flexibility side by side."],
  ["Rotation Preview", "Project starters, bench pieces, and post-trade depth chart changes."],
];

export function DashboardHero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-14">
      <div className="flex flex-col justify-center">
        <div className="mb-5 w-fit rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
          NBA Trade Machine + AI Roster Fit Evaluator
        </div>
        <h1 className="max-w-4xl text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
          RosterEdge
        </h1>
        <p className="mt-5 max-w-2xl text-xl font-medium text-slate-200">
          NBA Trade Machine + AI Roster Fit Evaluator
        </p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          Test two-team trades, check salary-cap validity, evaluate player fit with analytics, and preview how each roster changes after the deal.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#trade-machine"
            className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
          >
            Launch Trade Machine
          </a>
          <span className="text-sm text-slate-400">Mock data included. No API keys required.</span>
        </div>
      </div>

      <div id="features" className="grid gap-3 sm:grid-cols-2">
        {features.map(([title, description]) => (
          <FeatureCard key={title} title={title} description={description} />
        ))}
      </div>
    </section>
  );
}
