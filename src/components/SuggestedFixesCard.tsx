type SuggestedFixesCardProps = {
  fixes: string[];
};

export function SuggestedFixesCard({ fixes }: SuggestedFixesCardProps) {
  if (!fixes.length) {
    return null;
  }

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
      <h3 className="text-lg font-bold text-white">Suggested Fixes</h3>
      <ul className="mt-4 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
        {fixes.map((fix) => (
          <li key={fix} className="rounded-lg bg-black/20 p-3">{fix}</li>
        ))}
      </ul>
    </section>
  );
}
