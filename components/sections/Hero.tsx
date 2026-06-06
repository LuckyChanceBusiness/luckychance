import { DashboardMock, DashboardAlert } from "@/components/visuals/DashboardMock";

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
              <span className="hero-ul">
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
            <DashboardMock />
            <DashboardAlert />
          </div>
        </div>
      </div>
    </section>
  );
}
