import { ABOUT, CREDENTIALS } from "@/lib/constants";

function CredVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="cv cv-toss" aria-hidden="true">
        <span className="badge-ex">FORMER</span>
        <span className="wordmark">
          toss<span className="dim">.</span>
        </span>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="cv cv-fin" aria-hidden="true">
        <div className="row"><span className="lbl">REVENUE</span><span className="amt plus">+ 12,480,000</span></div>
        <div className="row"><span className="lbl">REFUND</span><span className="amt minus">− 320,500</span></div>
        <div className="row"><span className="lbl">FEE</span><span className="amt minus">− 187,200</span></div>
        <div className="footline"><span className="lbl">NET</span><span className="total">₩ 11,972,300</span></div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="cv cv-years" aria-hidden="true">
        <div className="big">8<span className="unit">YEARS</span></div>
        <div className="timeline">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="seg" />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="cv cv-ops" aria-hidden="true">
      <div className="kpis">
        <div className="kpi"><div className="v">1,284</div><div className="l">LEADS</div></div>
        <div className="kpi"><div className="v">₩4.2M</div><div className="l">REV</div></div>
        <div className="kpi"><div className="v">96%</div><div className="l">RETN</div></div>
      </div>
      <div className="chart">
        <svg viewBox="0 0 200 60" preserveAspectRatio="none">
          <path
            d="M0,50 Q20,42 40,38 T80,28 T120,18 T160,12 T200,6"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M0,50 Q20,42 40,38 T80,28 T120,18 T160,12 T200,6 L200,60 L0,60 Z"
            style={{ fill: "var(--accent)", fillOpacity: 0.1 }}
          />
        </svg>
      </div>
    </div>
  );
}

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
              className="cred-card reveal"
              data-d={i === 0 ? undefined : String(Math.min(i, 3))}
            >
              <CredVisual index={i} />
              <div className="cred-body">
                <div className="num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="badge-tag">
                  <span className="dot" />
                  <span>{c.badge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
