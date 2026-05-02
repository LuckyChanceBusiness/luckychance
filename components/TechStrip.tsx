const TECHS = [
  "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel",
  "Claude Code", "Cursor", "PostgreSQL", "Stripe / 토스페이먼츠",
  "OpenAI · Anthropic API", "Framer Motion",
];

export function TechStrip() {
  const items = [...TECHS, ...TECHS];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-inner">
        {items.map((t, i) => (
          <span key={i} className="strip-item">
            {t}
            <span className="sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
