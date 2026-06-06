import { ABOUT, CREDENTIALS } from "@/lib/constants";

export function About() {
  const [headlineLead, headlineTail] = ABOUT.headline.split("\n");

  return (
    <section id="about">
      <div className="wrap">
        <div className="sect-head">
          <div className="reveal">
            <div className="eyebrow">{ABOUT.eyebrow}</div>
            <h2 style={{ marginTop: 20 }}>
              {headlineLead}
              <br />
              <span className="accent-word">{headlineTail}</span>
            </h2>
          </div>
          <p className="desc reveal" data-d="1">
            {ABOUT.description}
          </p>
        </div>

        <div className="about-grid">
          {CREDENTIALS.map((c, i) => (
            <div
              key={c.badge}
              className={`why-card c${(i % 3) + 1} reveal`}
              data-d={i === 0 ? undefined : String(Math.min(i, 3))}
            >
              <div className="num mono">{String(i + 1).padStart(2, "0")}</div>
              <h3 style={{ marginTop: 18 }}>{c.title}</h3>
              <p>{c.description}</p>
              <div className="foot">
                <strong>{c.badge}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
