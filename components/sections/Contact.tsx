import { CONTACT_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id="contact"
      className="contact"
      style={{ background: "var(--bg-2)", borderTop: "1px solid var(--line)" }}
    >
      <div className="wrap">
        <div className="reveal">
          <div className="eyebrow" style={{ justifyContent: "center" }}>지금 시작하기</div>
        </div>
        <h2 className="big reveal" data-d="1" style={{ marginTop: 22 }}>
          지금 <span className="accent-word">무료 견적</span>을<br />
          받아보세요.
        </h2>
        <p className="sub reveal" data-d="2">
          간단한 요구사항만 알려주세요. 1-2일 안에 일정과 금액을 정확하게 회신드립니다.
        </p>

        <div className="contact-channels">
          <a href="#" className="ch-card primary reveal">
            <div className="ch-name">숨고에서 문의하기</div>
            <div className="ch-desc">가장 추천드립니다. 후기·평점·견적이 한 번에 가능해요.</div>
            <div className="ch-foot">
              <span>SOOMGO.COM</span>
              <span className="ch-arrow">↗</span>
            </div>
          </a>
          <a href="#" className="ch-card reveal" data-d="1">
            <div className="ch-name">카카오톡 1:1</div>
            <div className="ch-desc">빠른 질문이 있으시면.</div>
            <div className="ch-foot">
              <span>OPEN.KAKAO</span>
              <span className="ch-arrow">↗</span>
            </div>
          </a>
          <a href={CONTACT_LINKS.email} className="ch-card reveal" data-d="2">
            <div className="ch-name">이메일</div>
            <div className="ch-desc">긴 요구사항을 정리해서 보내주세요.</div>
            <div className="ch-foot">
              <span>{SITE_CONFIG.email.toUpperCase()}</span>
              <span className="ch-arrow">↗</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
