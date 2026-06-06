// TODO: 카피 검토 — 실제 운영 전 전체 텍스트 검수 필요

export const SITE_CONFIG = {
  name: "LuckyChance",
  representativeName: "[대표자명]", // TODO: 실제 대표자명 교체
  phone: "010-0000-0000", // TODO: 실제 연락처 교체
  email: "luckychance.dev@gmail.com",
  url: "https://luckychance.vercel.app",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export const HERO = {
  headline: "AI로 더 빠르게,\n더 합리적으로 만듭니다",
  subheadline:
    "아이디어 공유부터 배포까지 — 1-2주 납기, 합리적 단가로 완성해드립니다.",
  ctaPrimary: { label: "무료 상담 신청", href: "#" }, // TODO: 실제 숨고 링크 교체
  ctaSecondary: { label: "제작 사례 보기", href: "#services" },
};

// ─── Why Fast ─────────────────────────────────────────────────────────────────

export type WhyFastItem = {
  icon: string;
  title: string;
  description: string;
};

export const WHY_FAST_ITEMS: WhyFastItem[] = [
  {
    icon: "Zap",
    title: "AI 페어 프로그래밍",
    description:
      "Claude Code 등 최신 AI 개발 도구를 워크플로우에 통합해 코드 작성 속도를 대폭 단축합니다. 동일한 품질을 더 짧은 시간에 구현합니다.",
  },
  {
    icon: "Blocks",
    title: "검증된 모듈 재사용",
    description:
      "인증, 결제, 관리자 패널 등 자주 쓰이는 패턴을 사전에 구축해 매번 처음부터 짜지 않습니다. 안정성은 높이고 개발 기간은 줄입니다.",
  },
  {
    icon: "UserCheck",
    title: "빠른 의사결정 루프",
    description:
      "영업·기획·개발을 한 사람이 담당합니다. 중간 전달 과정이 없어 요구사항이 바로 코드로 이어지고, 변경에도 신속하게 대응합니다.",
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export type Service = {
  title: string;
  category: string;
  description: string;
  duration: string;
  priceRange: string;
  mockImage: string;
};

export const SERVICES: Service[] = [
  {
    title: "랜딩 페이지 / 홈페이지",
    category: "웹사이트",
    description:
      "브랜드 첫인상을 결정하는 페이지. 제품 소개, 포트폴리오, 스타트업 소개 페이지 등 전환 최적화된 디자인으로 제작합니다.",
    duration: "5-7일",
    priceRange: "50-150만원",
    mockImage: "/mock-1.png",
  },
  {
    title: "예약 · 주문 시스템",
    category: "비즈니스 툴",
    description:
      "미용실, 스튜디오, 음식점 예약부터 온라인 주문까지. 알림 발송, 일정 관리, 결제 연동을 포함한 실무형 시스템을 구축합니다.",
    duration: "2-3주",
    priceRange: "200-500만원",
    mockImage: "/mock-2.png",
  },
  {
    title: "AI 챗봇 · 자동화 도구",
    category: "AI 솔루션",
    description:
      "고객 응대 챗봇, 문서 요약, 반복 업무 자동화 등 Claude·GPT API를 활용한 실용적인 AI 도구를 빠르게 프로토타이핑합니다.",
    duration: "2-4주",
    priceRange: "300-800만원",
    mockImage: "/mock-3.png",
  },
  {
    title: "관리자 대시보드 · 내부 툴",
    category: "내부 시스템",
    description:
      "엑셀로 관리하던 데이터를 웹으로. 회원 관리, 주문 처리, 통계 대시보드 등 팀에 맞는 내부 운영 도구를 맞춤 제작합니다.",
    duration: "2-3주",
    priceRange: "200-600만원",
    mockImage: "/mock-4.png",
  },
];

// ─── Pricing ──────────────────────────────────────────────────────────────────

export type PricingFeature = {
  label: string;
  included: boolean | string;
};

export type PricingPlan = {
  name: string;
  price: string;
  duration: string;
  badge?: string;
  features: PricingFeature[];
  ctaLabel: string;
  ctaHref: string;
  highlighted: boolean;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "라이트",
    price: "50만원~",
    duration: "5-7일",
    highlighted: false,
    features: [
      { label: "페이지 수", included: "1페이지" },
      { label: "DB / 로그인", included: false },
      { label: "AI 기능", included: false },
      { label: "수정 횟수", included: "2회" },
      { label: "배포 세팅", included: true },
      { label: "유지보수", included: false },
    ],
    ctaLabel: "이 플랜으로 문의",
    ctaHref: "#", // TODO: 실제 숨고 링크 교체
  },
  {
    name: "스탠다드",
    price: "200만원~",
    duration: "2-3주",
    badge: "가장 인기",
    highlighted: true,
    features: [
      { label: "페이지 수", included: "5페이지 이내" },
      { label: "DB / 로그인", included: true },
      { label: "AI 기능", included: "옵션" },
      { label: "수정 횟수", included: "5회" },
      { label: "배포 세팅", included: true },
      { label: "유지보수", included: "1개월" },
    ],
    ctaLabel: "이 플랜으로 문의",
    ctaHref: "#", // TODO: 실제 숨고 링크 교체
  },
  {
    name: "커스텀",
    price: "견적 문의",
    duration: "협의",
    highlighted: false,
    features: [
      { label: "페이지 수", included: "무제한" },
      { label: "DB / 로그인", included: true },
      { label: "AI 기능", included: true },
      { label: "수정 횟수", included: "무제한" },
      { label: "배포 세팅", included: true },
      { label: "유지보수", included: "협의" },
    ],
    ctaLabel: "견적 문의하기",
    ctaHref: "#", // TODO: 실제 숨고 링크 교체
  },
];

// ─── Process ──────────────────────────────────────────────────────────────────

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  duration: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "상담",
    description: "숨고 메시지로 요구사항을 청취하고 무료 견적을 회신합니다.",
    duration: "1일",
  },
  {
    step: 2,
    title: "요구사항 확정",
    description: "스펙 문서를 공유하고, 일정과 금액을 합의한 뒤 계약합니다.",
    duration: "1-2일",
  },
  {
    step: 3,
    title: "개발",
    description: "매일 또는 격일로 진행 상황을 공유하며 투명하게 작업합니다.",
    duration: "1-3주",
  },
  {
    step: 4,
    title: "검수 & 수정",
    description: "약속된 횟수만큼 피드백을 반영합니다.",
    duration: "2-5일",
  },
  {
    step: 5,
    title: "배포 & 인수인계",
    description: "도메인·서버를 세팅하고 운영 가이드를 전달합니다.",
    duration: "1-2일",
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "정말 1-2주 만에 가능한가요?",
    answer:
      "스코프와 플랜에 따라 다릅니다. 단일 랜딩 페이지는 5-7일 내 가능하지만, DB 연동·로그인·AI 기능이 포함된 경우 2-3주가 현실적인 기간입니다. 상담 시 정확한 일정을 안내해드립니다.",
  },
  {
    question: "코드 소유권은 누구에게 있나요?",
    answer:
      "인수 후 100% 의뢰인 소유입니다. 계약 완료 시점에 전체 소스코드와 저장소 접근 권한을 이전합니다.",
  },
  {
    question: "유지보수는 어떻게 하나요?",
    answer:
      "스탠다드 플랜은 배포 후 1개월 무상 유지보수가 포함됩니다. 이후에는 건별 또는 월정액 유지보수 계약으로 진행 가능합니다.",
  },
  {
    question: "AI로 만든 코드 품질은 괜찮나요?",
    answer:
      "AI는 코드 작성을 보조하는 도구이며, 설계·검수·테스트는 개발자가 직접 수행합니다. TypeScript 타입 안전성, 컴포넌트 분리, 성능 최적화 등 품질 기준을 동일하게 적용합니다.",
  },
  {
    question: "결제·계약은 어떻게 진행되나요?",
    answer:
      "착수금 50%, 완료 후 잔금 50% 구조입니다. 전자계약서(카카오 전자서명 등)로 진행하며, 세금계산서 발행이 가능합니다.",
  },
  {
    question: "작업 중 요구사항이 바뀌면요?",
    answer:
      "계약 스펙 내 소규모 변경은 무료로 반영합니다. 범위가 크게 달라질 경우 추가 견적을 협의합니다. 스펙 문서를 사전에 명확히 하는 이유입니다.",
  },
  {
    question: "기술 스택은 선택할 수 있나요?",
    answer:
      "기본은 Next.js + TypeScript + Vercel이지만, 요구사항에 따라 조정 가능합니다. 특정 스택이 필요하면 상담 시 말씀해주세요.",
  },
];

// ─── Contact ─────────────────────────────────────────────────────────────────

export const CONTACT_LINKS = {
  soomgo: "#", // TODO: 실제 숨고 프로필 링크 교체
  kakao: "#", // TODO: 실제 카카오 오픈채팅 링크 교체
  email: `mailto:${SITE_CONFIG.email}`,
};

// ─── About / Founder ─────────────────────────────────────────────────────────

export type Credential = {
  badge: string;
  title: string;
  description: string;
};

export const ABOUT = {
  eyebrow: "FOUNDER",
  headline: "아이디어를 실제 매출로 바꿔 본\n개발자가 만듭니다",
  description:
    "핀테크에서 회계·정산 시스템을, AI 교육회사에서 매출·리드 운영을 직접 개발하고 운영했습니다. 같은 손이 만들고, 같은 손이 책임집니다.",
};

export const CREDENTIALS: Credential[] = [
  {
    badge: "EX-TOSS",
    title: "전직 TOSS 개발자",
    description:
      "국내 최고 수준의 코드 리뷰·운영 기준을 거치며 단단한 엔지니어링 감각을 다져왔습니다.",
  },
  {
    badge: "FINTECH",
    title: "회계 · 정산 시스템 개발",
    description:
      "돈이 오가는 영역에서 0.01원도 틀리지 않는 정확성과 트랜잭션 설계를 다뤄왔습니다.",
  },
  {
    badge: "8 YEARS",
    title: "백엔드 개발 경력 8년",
    description:
      "스타트업·대기업을 거치며 작은 MVP부터 트래픽이 큰 서비스까지 직접 설계하고 운영했습니다.",
  },
  {
    badge: "AI · OPS",
    title: "AI 교육회사 매출 시스템 운영",
    description:
      "리드 관리·영업 관리·대시보드를 바이브코딩으로 직접 만들고, 지금도 지속 운영하고 있습니다.",
  },
];
