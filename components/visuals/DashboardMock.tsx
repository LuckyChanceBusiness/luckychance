export function DashboardMock() {
  return (
    <div className="dm" aria-hidden="true">
      <div className="dm-titlebar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="ws">LuckyChance Console — production</span>
        <span className="period">APR 2026</span>
      </div>

      <div className="dm-body">
        <div className="dm-head">
          <div>
            <div className="eyebrow">REVENUE · APR</div>
            <div className="big">₩48,720,000</div>
            <div className="delta up">▲ 18.4% vs Mar</div>
          </div>
          <div className="chips">
            <span className="chip">DAY</span>
            <span className="chip on">WEEK</span>
            <span className="chip">MONTH</span>
          </div>
        </div>

        <div className="dm-chart">
          <svg viewBox="0 0 320 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="dmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0.22 }} />
                <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path
              d="M0,78 L40,70 L80,72 L120,55 L160,58 L200,42 L240,38 L280,22 L320,18"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0,78 L40,70 L80,72 L120,55 L160,58 L200,42 L240,38 L280,22 L320,18 L320,100 L0,100 Z"
              fill="url(#dmGrad)"
            />
            {[78, 70, 72, 55, 58, 42, 38, 22, 18].map((y, i) => (
              <circle key={i} cx={i * 40} cy={y} r="2" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" />
            ))}
          </svg>
        </div>

        <div className="dm-kpis">
          <div className="kpi">
            <div className="l">LEADS</div>
            <div className="v">1,284</div>
            <div className="d up">▲ 12.3%</div>
          </div>
          <div className="kpi">
            <div className="l">CONV.</div>
            <div className="v">4.8%</div>
            <div className="d up">▲ 0.4pt</div>
          </div>
          <div className="kpi">
            <div className="l">CHURN</div>
            <div className="v">2.1%</div>
            <div className="d down">▼ 0.3pt</div>
          </div>
          <div className="kpi">
            <div className="l">NPS</div>
            <div className="v">68</div>
            <div className="d up">▲ 4</div>
          </div>
        </div>

        <div className="dm-rows">
          <div className="row-head">
            <span>RECENT LEADS</span>
            <span>STATUS</span>
          </div>
          <div className="row">
            <span className="name">김민지 · 카페 예약</span>
            <span className="pill green">계약</span>
          </div>
          <div className="row">
            <span className="name">박상우 · 학원 대시보드</span>
            <span className="pill blue">상담중</span>
          </div>
          <div className="row">
            <span className="name">이지현 · 랜딩 페이지</span>
            <span className="pill green">계약</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardAlert() {
  return (
    <div className="dm-alert" aria-hidden="true">
      <div className="alert-dot" />
      <div>
        <div className="alert-title">신규 결제 · ₩240,000</div>
        <div className="alert-sub">2분 전 · 박상우님 결제 완료</div>
      </div>
    </div>
  );
}
