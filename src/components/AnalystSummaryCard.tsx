type AnalystSummaryCardProps = {
  summary: string;
};

export function AnalystSummaryCard({ summary }: AnalystSummaryCardProps) {
  return (
    <section className="rounded-lg border border-violet-300/20 bg-violet-400/10 p-5">
      <div className="text-xs font-bold uppercase tracking-[0.22em] text-violet-100/80">AI Analyst Summary</div>
      <p className="mt-3 text-base leading-7 text-violet-50">{summary}</p>
    </section>
  );
}
