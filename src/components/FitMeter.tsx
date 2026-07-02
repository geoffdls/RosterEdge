type FitMeterProps = {
  score: number;
  label: string;
};

export function FitMeter({ score, label }: FitMeterProps) {
  const color = score >= 80 ? "text-emerald-200" : score >= 65 ? "text-cyan-200" : score >= 50 ? "text-amber-200" : "text-rose-200";

  return (
    <div className="flex items-center gap-4">
      <div
        className="grid h-24 w-24 shrink-0 place-items-center rounded-full"
        style={{ background: `conic-gradient(rgb(103 232 249) ${score * 3.6}deg, rgba(255,255,255,0.08) 0deg)` }}
      >
        <div className="grid h-20 w-20 place-items-center rounded-full bg-slate-950">
          <span className={`text-2xl font-black ${color}`}>{score}</span>
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Fit Score</div>
        <div className="mt-1 text-xl font-black text-white">{label}</div>
      </div>
    </div>
  );
}
