/**
 * Mint-green chips for industries served.
 * @param {{ industries?: string[] }} props
 */
export function IndustriesChips({ industries }) {
  if (!industries?.length) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-extrabold text-navy">Industries We Serve</h2>
      <div className="flex flex-wrap gap-2.5">
        {industries.map((industry) => (
          <span
            key={industry}
            className="rounded-full border border-primary/20 bg-light-green px-4 py-1.5 text-xs font-semibold text-primary"
          >
            {industry}
          </span>
        ))}
      </div>
    </div>
  );
}
