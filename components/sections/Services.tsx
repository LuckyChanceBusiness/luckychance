export function Services() {
  return (
    <section id="services" style={{ background: "var(--bg-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="sect-head">
          <div className="reveal">
            <div className="eyebrow">제작 가능한 서비스</div>
            <h2 style={{ marginTop: 20 }}>
              이런 것들을<br />
              <span className="accent-word">만들어왔습니다.</span>
            </h2>
          </div>
          <p className="desc reveal" data-d="1">
            랜딩 페이지부터 AI 기반 자동화 도구까지, 작은 단위로 빠르게 출시하는 프로젝트를 주로 진행합니다.
            아래 4가지 외에도 가능한 영역이 많으니 가볍게 문의해 주세요.
          </p>
        </div>

        <div className="svc-grid">
          <a href="#contact" className="svc-card reveal">
            <div className="svc-mock mock-1">
              <div className="browser-frame">
                <div className="bar"><i /><i /><i /></div>
                <div className="body">
                  <div className="h" />
                  <div className="l" />
                  <div className="l short" />
                  <div className="btn-mock" />
                </div>
              </div>
            </div>
            <div className="svc-body">
              <div className="svc-cat">Type 01 — Marketing</div>
              <h3>랜딩 페이지 / 홈페이지</h3>
              <p className="desc">제품·서비스 소개, 회사 홈페이지, 브랜드 사이트. 반응형, SEO, 성능까지 기본 탑재.</p>
              <div className="svc-meta">
                <div className="item">
                  <div className="l">기간</div>
                  <div className="v">약 1주</div>
                </div>
                <div className="item">
                  <div className="l">예상 비용</div>
                  <div className="v">50–150만원</div>
                </div>
              </div>
            </div>
          </a>

          <a href="#contact" className="svc-card reveal" data-d="1">
            <div className="svc-mock mock-2">
              <div className="cal" aria-hidden="true">
                <div className="day" /><div className="day" /><div className="day lite" /><div className="day" /><div className="day" /><div className="day lite" /><div className="day" />
                <div className="day" /><div className="day sel" /><div className="day" /><div className="day" /><div className="day lite" /><div className="day" /><div className="day" />
                <div className="day lite" /><div className="day" /><div className="day" /><div className="day" /><div className="day" /><div className="day sel" /><div className="day" />
                <div className="day" /><div className="day" /><div className="day" /><div className="day lite" /><div className="day" /><div className="day" /><div className="day" />
              </div>
            </div>
            <div className="svc-body">
              <div className="svc-cat">Type 02 — Booking</div>
              <h3>예약 · 주문 시스템</h3>
              <p className="desc">캘린더 예약, 상품 주문, 결제 연동, 관리자까지. 카페·스튜디오·소규모 커머스에 적합합니다.</p>
              <div className="svc-meta">
                <div className="item">
                  <div className="l">기간</div>
                  <div className="v">2–3주</div>
                </div>
                <div className="item">
                  <div className="l">예상 비용</div>
                  <div className="v">200–500만원</div>
                </div>
              </div>
            </div>
          </a>

          <a href="#contact" className="svc-card reveal" data-d="2">
            <div className="svc-mock mock-3">
              <div className="chat" aria-hidden="true">
                <div className="bubble bot">안녕하세요! 무엇을 도와드릴까요?</div>
                <div className="bubble me">매장 영업시간 알려주세요</div>
                <div className="bubble bot">
                  <span className="typing"><i /><i /><i /></span>
                </div>
              </div>
            </div>
            <div className="svc-body">
              <div className="svc-cat">Type 03 — AI</div>
              <h3>AI 챗봇 · 자동화 도구</h3>
              <p className="desc">고객 응대 챗봇, 문서 요약기, 내부 워크플로우 자동화. OpenAI / Claude API 기반.</p>
              <div className="svc-meta">
                <div className="item">
                  <div className="l">기간</div>
                  <div className="v">2–4주</div>
                </div>
                <div className="item">
                  <div className="l">예상 비용</div>
                  <div className="v">300–800만원</div>
                </div>
              </div>
            </div>
          </a>

          <a href="#contact" className="svc-card reveal" data-d="3">
            <div className="svc-mock mock-4">
              <div className="dash" aria-hidden="true">
                <div className="stats">
                  <div className="s"><div className="v">1,284</div><div className="l">USERS</div></div>
                  <div className="s"><div className="v">₩4.2M</div><div className="l">REVENUE</div></div>
                  <div className="s"><div className="v">96%</div><div className="l">RETENTION</div></div>
                </div>
                <div className="chart">
                  <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                    <path d="M0,45 Q20,40 40,35 T80,28 T120,20 T160,15 T200,10" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
                    <path d="M0,45 Q20,40 40,35 T80,28 T120,20 T160,15 T200,10 L200,60 L0,60 Z" style={{ fill: "var(--accent)", fillOpacity: 0.12 }} />
                  </svg>
                </div>
              </div>
            </div>
            <div className="svc-body">
              <div className="svc-cat">Type 04 — Internal</div>
              <h3>관리자 대시보드 · 내부 툴</h3>
              <p className="desc">엑셀로 굴리던 업무를 웹으로. 권한 관리, 차트, CSV 입출력까지 깔끔하게.</p>
              <div className="svc-meta">
                <div className="item">
                  <div className="l">기간</div>
                  <div className="v">2–3주</div>
                </div>
                <div className="item">
                  <div className="l">예상 비용</div>
                  <div className="v">200–600만원</div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
