# 외주 개발 랜딩 페이지

AI 기반 1인 외주 개발자 영업/포트폴리오 원페이지 (Next.js 16 + Tailwind v4 + Framer Motion).

## 로컬 실행

```bash
npm install
npm run dev
# http://localhost:3000
```

## 커스터마이징 가이드

모든 콘텐츠는 **`lib/constants.ts`** 한 파일에서 관리합니다. `// TODO:` 주석이 달린 항목을 순서대로 교체하세요.

### 1. 연락처 링크

```ts
// lib/constants.ts

export const CONTACT_LINKS = {
  soomgo: "https://soomgo.com/profile/...",   // 숨고 프로필 URL
  kakao:  "https://open.kakao.com/o/...",      // 카카오 오픈채팅 URL
  email:  "mailto:your@email.com",
};

export const HERO = {
  ctaPrimary: { label: "무료 상담 신청", href: "https://soomgo.com/..." },
  ...
};
```

### 2. 사업자 정보

```ts
export const SITE_CONFIG = {
  name:                "실제 상호명",
  representativeName:  "홍길동",
  phone:               "010-1234-5678",
  email:               "contact@example.com",
};
```

### 3. 가격표

`PRICING_PLANS` 배열에서 `price`, `duration`, `features` 수정.

### 4. FAQ

`FAQ_ITEMS` 배열에서 항목 추가/수정/삭제.

### 5. 서비스 카드

`SERVICES` 배열에서 `title`, `description`, `priceRange`, `duration` 수정.  
실제 스크린샷은 `public/mock-1.png` ~ `public/mock-4.png`를 교체 (권장 크기: 800×450).

### 6. 메타데이터

`app/layout.tsx`의 `metadata` 객체에서 페이지 제목·설명·OG 이미지 수정.

## 배포 (Vercel)

```bash
npx vercel
```

GitHub 연결 후 `main` 브랜치 푸시 시 자동 배포됩니다.
