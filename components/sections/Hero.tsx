export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-blob" />
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-badge reveal">
              <span className="dot" />
              <span>2026년 5월 — 신규 프로젝트 2건 모집 중</span>
            </div>
            <h1 className="hero-title reveal" data-d="1">
              AI로 더 빠르게,<br />
              더 <span className="accent-word">합리적으로</span> <br />
              <span className="underline">
                웹을 만듭니다
                <svg viewBox="0 0 300 12" preserveAspectRatio="none">
                  <path d="M2 8 Q 75 2, 150 7 T 298 6" />
                </svg>
              </span>
            </h1>
            <p className="hero-sub reveal" data-d="2">
              1-2주 납기, 합리적 단가, 아이디어부터 배포까지 한 사람이 책임집니다.
              숨고에서 만난 의뢰인 분들과 직접 일해온 1인 개발자의 작업 방식이에요.
            </p>
            <div className="hero-cta reveal" data-d="3">
              <a href="#contact" className="btn btn-accent btn-lg">
                무료 상담 신청하기
                <span className="arrow">→</span>
              </a>
              <a href="#services" className="btn btn-ghost btn-lg">
                서비스 살펴보기
              </a>
            </div>
            <div className="hero-meta reveal" data-d="4">
              <div className="stat">
                <div className="num" data-target="42">42</div>
                <div className="lbl">완료한 프로젝트</div>
              </div>
              <div className="stat">
                <div className="num" data-target="9">9</div>
                <div className="lbl">평균 납기 (일)</div>
              </div>
              <div className="stat">
                <div className="num">
                  <span className="star">★</span>4.97
                </div>
                <div className="lbl">의뢰인 평점</div>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal" data-d="2">
            <div className="hv-card hv-main">
              <div className="titlebar">
                <span /><span /><span />
                <span className="url">~/projects/your-app</span>
              </div>
              <div className="code">
                <span className="ln"><span className="c">{"// 의뢰: 카페 예약 시스템"}</span></span>
                <span className="ln"><span className="c">{"// 일정: 14일 — Day 3"}</span></span>
                <span className="ln">&nbsp;</span>
                <span className="ln"><span className="k">export async function</span> <span className="f">bookSlot</span>(</span>
                <span className="ln">&nbsp;&nbsp;<span className="k">date</span>{": Date,"}</span>
                <span className="ln">&nbsp;&nbsp;<span className="k">customer</span>{": Customer,"}</span>
                <span className="ln">{") {"}</span>
                <span className="ln">&nbsp;&nbsp;<span className="k">const</span>{" slot = "}<span className="k">await</span> <span className="f">findSlot</span>(date)</span>
                <span className="ln">&nbsp;&nbsp;<span className="k">if</span>{" (!slot.available) {"}</span>
                <span className="ln">&nbsp;&nbsp;&nbsp;&nbsp;<span className="k">throw new</span> <span className="f">SlotTaken</span>(<span className="s">{"'이미 예약됨'"}</span>)</span>
                <span className="ln">&nbsp;&nbsp;{"}"}</span>
                <span className="ln">&nbsp;&nbsp;<span className="k">return</span> <span className="f">reserve</span>(slot, customer)<span className="cursor" /></span>
                <span className="ln">{"}"}</span>
              </div>
            </div>
            <div className="hv-card hv-mini">
              <div className="label">Build Status — 14:32</div>
              <div className="row"><span className="check" /><span>회원가입 / 로그인</span></div>
              <div className="row"><span className="check" /><span>예약 캘린더 UI</span></div>
              <div className="row"><span className="check" /><span>결제 (토스페이먼츠)</span></div>
              <div className="row" style={{ opacity: 0.5 }}>
                <span className="check" style={{ background: "var(--ink-3)" }} />
                <span>관리자 페이지</span>
              </div>
            </div>
            <div className="hv-tag">⚡ 어제까지 → 오늘 배포</div>
          </div>
        </div>
      </div>
    </section>
  );
}
