export function WhyFast() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="sect-head">
          <div className="reveal">
            <div className="eyebrow">왜 빠르고 합리적인가</div>
            <h2 style={{ marginTop: 20 }}>
              싸고 빠른 게 아니라,<br />
              <span className="accent-word">구조적으로 효율</span>이 납니다.
            </h2>
          </div>
          <p className="desc reveal" data-d="1">
            품질을 깎아서 가격을 맞추지 않습니다.
            AI 페어 프로그래밍, 검증된 코드 모듈, 1인 운영의 빠른 의사결정이 합쳐지면
            같은 결과물을 절반의 시간과 비용으로 만들 수 있어요.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-card c1 reveal">
            <div className="num">01</div>
            <div className="icon">
              <svg viewBox="0 0 24 24">
                <path d="M13 2 L4 14 H11 L10 22 L20 10 H13 Z" />
              </svg>
            </div>
            <h3>AI 페어 프로그래밍</h3>
            <p>Claude Code, Cursor 같은 최신 AI 도구를 일상적으로 씁니다. 반복 작업·보일러플레이트는 AI가, 설계와 의사결정은 사람이.</p>
            <div className="speedbar" aria-hidden="true">
              <div className="seg on" /><div className="seg on" /><div className="seg on" /><div className="seg on" /><div className="seg on" />
            </div>
            <div className="foot"><strong>코드 작성 속도</strong> 이전 대비 4-5배</div>
          </div>

          <div className="why-card c2 reveal" data-d="1">
            <div className="num">02</div>
            <div className="icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </div>
            <h3>검증된 모듈 재사용</h3>
            <p>인증, 결제, 관리자, 이메일 알림처럼 반복되는 패턴은 미리 만들어둔 검증된 모듈을 조립합니다. 매번 새로 짜지 않아요.</p>
            <div className="foot"><strong>재사용 모듈</strong> 18개 · 지속 업데이트</div>
          </div>

          <div className="why-card c3 reveal" data-d="2">
            <div className="num">03</div>
            <div className="icon">
              <svg viewBox="0 0 24 24">
                <path d="M3 12 H 21" />
                <path d="M12 3 L 21 12 L 12 21" />
              </svg>
            </div>
            <h3>빠른 의사결정 루프</h3>
            <p>영업·기획·디자인·개발이 한 사람. 회의, 핸드오프, 부서간 핑퐁이 없습니다. 의뢰인과 직접 1:1로 빠르게 결정해요.</p>
            <div className="foot"><strong>피드백 → 반영</strong> 평균 24시간 이내</div>
          </div>
        </div>
      </div>
    </section>
  );
}
