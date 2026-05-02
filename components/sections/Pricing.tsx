export function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="sect-head">
          <div className="reveal">
            <div className="eyebrow">투명한 가격</div>
            <h2 style={{ marginTop: 20 }}>
              숨기는 비용 없이,<br />
              <span className="accent-word">처음부터 명확하게.</span>
            </h2>
          </div>
          <p className="desc reveal" data-d="1">
            프로젝트 규모와 필요한 기능에 따라 3가지 플랜을 제안합니다. 실제 견적은 상담 후 1-2일 안에 정확한 금액으로 회신드려요.
          </p>
        </div>

        <div className="price-grid">
          <div className="price-card reveal">
            <div className="plan">Light</div>
            <div className="price">50<span className="small">만원~</span></div>
            <div className="pdesc">한 페이지 짜리 소개·랜딩 사이트.</div>
            <div className="price-features">
              <div className="f"><span className="ico">·</span><span><span className="label-l">5–7일</span> 납기</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">1페이지</span> 구성</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">반응형</span> + SEO 기본</span></div>
              <div className="f off"><span className="ico">×</span><span>DB · 로그인 기능</span></div>
              <div className="f off"><span className="ico">×</span><span>AI 기능</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">2회</span> 수정</span></div>
            </div>
            <div className="price-cta">
              <a href="#contact" className="btn-plan">이 플랜으로 문의</a>
            </div>
          </div>

          <div className="price-card featured reveal" data-d="1">
            <div className="badge">⭐ 가장 인기</div>
            <div className="plan">Standard</div>
            <div className="price">200<span className="small">만원~</span></div>
            <div className="pdesc">로그인·DB가 들어가는 일반적인 웹앱.</div>
            <div className="price-features">
              <div className="f"><span className="ico">·</span><span><span className="label-l">2–3주</span> 납기</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">5페이지</span> 이내</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">DB · 로그인</span> 포함</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">AI 기능</span> 옵션 추가</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">5회</span> 수정</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">1개월</span> 무상 유지보수</span></div>
            </div>
            <div className="price-cta">
              <a href="#contact" className="btn-plan">이 플랜으로 문의</a>
            </div>
          </div>

          <div className="price-card reveal" data-d="2">
            <div className="plan">Custom</div>
            <div className="price" style={{ fontSize: 36, paddingTop: 4 }}>견적 문의</div>
            <div className="pdesc">규모가 크거나 특별한 요건이 있는 프로젝트.</div>
            <div className="price-features">
              <div className="f"><span className="ico">·</span><span><span className="label-l">일정 협의</span></span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">페이지 수</span> 무제한</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">복잡한 DB</span> 설계</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">AI 기능</span> 자유 구성</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">수정</span> 무제한</span></div>
              <div className="f"><span className="ico">·</span><span><span className="label-l">유지보수</span> 별도 협의</span></div>
            </div>
            <div className="price-cta">
              <a href="#contact" className="btn-plan">이 플랜으로 문의</a>
            </div>
          </div>
        </div>

        <p className="price-foot reveal">
          모든 플랜은 부가세 별도.{" "}
          <a href="#contact">상담 후 정확한 견적</a>을 1-2일 내 회신드립니다.
        </p>
      </div>
    </section>
  );
}
