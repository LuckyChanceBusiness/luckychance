export function Process() {
  const steps = [
    { num: "01", title: "상담", desc: "숨고 메시지로 요구사항을 듣고, 무료 견적을 회신드려요.", dur: "1일" },
    { num: "02", title: "요구사항 확정", desc: "스펙 문서를 공유하고, 일정·금액에 합의 후 계약합니다.", dur: "1–2일" },
    { num: "03", title: "개발", desc: "매일 또는 격일로 진행 상황을 카톡·노션으로 공유해요.", dur: "1–3주" },
    { num: "04", title: "검수 · 수정", desc: "약속된 횟수만큼 피드백을 반영합니다. 트래킹은 노션으로.", dur: "2–4일" },
    { num: "05", title: "배포 · 인수인계", desc: "도메인·서버 세팅, 운영 가이드 영상까지 전달드려요.", dur: "1일" },
  ];

  return (
    <section className="proc-section" id="process">
      <div className="wrap">
        <div className="sect-head">
          <div className="reveal">
            <div className="eyebrow">작업 프로세스</div>
            <h2 style={{ marginTop: 20 }}>
              상담부터 배포까지,<br />
              <span className="accent-word">5단계.</span>
            </h2>
          </div>
          <p className="desc reveal" data-d="1">
            각 단계마다 진행 상황을 투명하게 공유합니다. 의뢰인이 답답해하지 않도록, 매일 또는 격일로 업데이트해요.
          </p>
        </div>

        <div className="proc-wrap">
          {steps.map((s, i) => (
            <div key={s.num} className="proc-step reveal" data-d={i > 0 ? String(i) : undefined}>
              <div className="step-num">
                {s.num} <span className="small">/ 05</span>
              </div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <div className="duration">{s.dur}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
