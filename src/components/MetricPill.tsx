type MetricPillProps = {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad" | "ai";
};

const tones = {
  neutral: "border-white/10 bg-white/[0.045] text-slate-200",
  good: "border-emerald-300/20 bg-emerald-400/10 text-emerald-100",
  warn: "border-amber-300/20 bg-amber-400/10 text-amber-100",
  bad: "border-rose-300/20 bg-rose-400/10 text-rose-100",
  ai: "border-violet-300/20 bg-violet-400/10 text-violet-100",
};

export function MetricPill({ label, value, tone = "neutral" }: MetricPillProps) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${tones[tone]}`}>
      <div className="text-[0.68rem] uppercase tracking-[0.18em] opacity-70">{label}</div>
      <div className="mt-1 text-sm font-bold">{value}</div>
    </div>
  );
}
