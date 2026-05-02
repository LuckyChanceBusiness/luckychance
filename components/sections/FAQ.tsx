"use client";

import { useState, useRef } from "react";

const ITEMS = [
  {
    q: "정말 1-2주 만에 만들 수 있나요?",
    a: "스코프와 플랜에 따라 다릅니다. 한 페이지짜리 랜딩이라면 1주 안에 충분히 가능하고, 로그인·DB가 들어가는 일반 웹앱은 2-3주가 보통이에요. 무리한 일정을 약속하기보다, 상담 시 솔직하게 가능한 범위를 말씀드립니다.",
  },
  {
    q: "코드 소유권은 누구에게 있나요?",
    a: "인수 후 100% 의뢰인 소유입니다. GitHub 저장소 권한 이전, 도메인·서버 계정 이전까지 깔끔하게 마무리해드려요. 묶어두지 않습니다.",
  },
  {
    q: "유지보수는 어떻게 진행되나요?",
    a: "Standard 플랜 이상은 1개월 무상 유지보수가 포함됩니다. 이후에는 시간제(시간당 청구) 또는 월 정액제 중 선택할 수 있어요. 의뢰인이 직접 운영하실 수 있도록 Notion 가이드도 함께 드립니다.",
  },
  {
    q: "AI로 만든 코드, 품질은 괜찮은가요?",
    a: "AI는 도구일 뿐이고, 모든 코드는 개발자가 직접 검토·수정합니다. 오히려 반복 작업이 줄어들어 설계와 테스트에 더 집중할 수 있어요. 타입스크립트 + 테스트 코드 + 코드 리뷰 워크플로우는 일반적인 외주보다 오히려 더 꼼꼼합니다.",
  },
  {
    q: "결제·계약은 어떻게 진행되나요?",
    a: "전자계약서를 작성한 뒤, 50% 선금 / 50% 잔금 구조로 진행합니다. 큰 프로젝트는 3단계로 나누기도 해요. 사업자 발행 세금계산서 / 현금영수증 모두 가능합니다.",
  },
  {
    q: "작업 중 요구사항이 바뀌면요?",
    a: "작은 변경은 약속된 수정 횟수 안에서 흡수합니다. 범위를 크게 바꾸는 변경(예: 새 기능 추가)은 일정·금액 영향도를 알려드린 뒤 합의해서 반영해요. 갑자기 추가비용이 청구되는 일은 없습니다.",
  },
  {
    q: "기술 스택은 선택할 수 있나요?",
    a: "기본 스택은 Next.js + TypeScript + Supabase + Vercel입니다. 가장 빠르게 만들고 안정적으로 운영할 수 있는 조합이에요. 특정 스택이 꼭 필요하시다면(예: Wordpress, Laravel) 가능 여부를 상담 시 알려드립니다.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button
        className="faq-q"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{q}</span>
        <span className="plus">
          <svg viewBox="0 0 12 12">
            <line x1="6" y1="1" x2="6" y2="11" />
            <line x1="1" y1="6" x2="11" y2="6" />
          </svg>
        </span>
      </button>
      <div
        className="faq-a"
        style={{ maxHeight: open ? (innerRef.current?.offsetHeight ?? 0) + "px" : "0" }}
      >
        <div className="faq-a-inner" ref={innerRef}>{a}</div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq">
      <div className="wrap" style={{ maxWidth: 880 }}>
        <div className="sect-head" style={{ gridTemplateColumns: "1fr", textAlign: "center", marginBottom: 56 }}>
          <div className="reveal">
            <div className="eyebrow" style={{ justifyContent: "center" }}>자주 묻는 질문</div>
            <h2 style={{ marginTop: 20 }}>
              궁금한 게 있으신가요?<br />
              <span className="accent-word">먼저 살펴보세요.</span>
            </h2>
          </div>
        </div>
        <div className="faq-list reveal">
          {ITEMS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
