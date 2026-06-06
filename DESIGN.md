# LuckyChance Design System

> **Single source of truth.** UI 결정은 이 문서를 따른다. 새 컴포넌트를 만들 때 토큰 밖의 값을 쓰고 싶다면 먼저 이 문서에 토큰을 추가하라.

---

## 1. Brand North Star

> **"Disciplined minimalism for a one-person studio."**

조용하지만 자신 있는 시각 언어. 색·간격·모션 어디서도 과시하지 않는다. 빈 공간과 정확한 정렬이 신뢰를 만든다.

**Reference**
- [Linear](https://linear.app) — 절제된 색, 미세한 hover, 모노 디테일
- [Vercel](https://vercel.com) — 흰 배경·딥 블랙·하나의 액센트
- [Resend](https://resend.com) — 고밀도 타이포, 단단한 그리드, 차분한 모션

**Do / Don't**

| ✅ Do | ❌ Don't |
|---|---|
| 한 화면에 액센트 색 1개만 사용 | 액센트 + warm + green을 한 영역에 동시 노출 |
| hover 시 0~6px 의 미세 lift + 150~250ms transition | 큰 transform/회전/glow |
| 숫자·라벨엔 mono 폰트, 본문은 Pretendard | 본문에 mono 섞기, 장식용 산세리프 추가 |
| `var(--*)` 토큰 사용 | `oklch(...)`, `#hex`, `12px 24px` 같은 raw 값 |
| 8px 그리드(4/8/12/16/20/24...) 위 배치 | 11/13/17 같은 임의 픽셀 |

---

## 2. Color

OKLCH 색공간 사용. 모든 색은 `:root` 토큰을 통해서만 접근.

### 2.1 Neutral (Ink / Background / Line)

| 토큰 | 값 | 용도 |
|---|---|---|
| `--ink` | `oklch(0.20 0.012 265)` | 주 텍스트, primary 버튼 배경 |
| `--ink-ink` | `oklch(0.27 0.012 265)` | primary 버튼 hover |
| `--ink-2` | `oklch(0.40 0.012 265)` | 본문 보조 텍스트, 카드 설명 |
| `--ink-3` | `oklch(0.58 0.012 265)` | 라벨·메타·placeholder |
| `--bg` | `oklch(0.987 0.005 90)` | 페이지 배경 |
| `--bg-2` | `oklch(0.965 0.008 90)` | 섹션·인풋 배경 |
| `--bg-card` | `#ffffff` | 카드 배경 |
| `--line` | `oklch(0.90 0.006 265)` | 모든 경계선 |
| `--line-2` | `oklch(0.94 0.006 265)` | 더 옅은 경계선 (보조) |
| `--line-strong` | `oklch(0.85 0.006 265)` | hover 시 강조 경계선 |

### 2.2 On-Dark (다크 카드 위 텍스트)

| 토큰 | 값 | 용도 |
|---|---|---|
| `--on-dark` | `oklch(0.92 0.005 90)` | 다크 카드 위 주 텍스트 |
| `--on-dark-2` | `oklch(0.85 0.005 90)` | 다크 카드 위 본문 |
| `--on-dark-3` | `oklch(0.80 0.005 90)` | 다크 카드 위 보조 |
| `--on-dark-4` | `oklch(0.78 0.005 90)` | 다크 카드 위 메타·라벨 |

### 2.3 Accent (단 1개)

**액센트는 보라 1개만.** 강조가 두 개면 강조가 없는 것.

| 토큰 | 값 | 용도 |
|---|---|---|
| `--accent` | `oklch(0.52 0.19 258)` | 링크, 액센트 버튼, 주요 강조 단어 |
| `--accent-bright` | `oklch(0.62 0.18 258)` | 액센트 버튼 inset highlight |
| `--accent-ink` | `oklch(0.32 0.12 258)` | 액센트 색 위 텍스트 |
| `--accent-soft` | `oklch(0.94 0.04 258)` | 액센트 배경 틴트 (배지·아이콘 박스) |

### 2.4 State (warm / green)

**warm·green은 상태 표시 전용.** 일반 텍스트나 배경에 쓰지 않는다.

| 토큰 | 값 | 용도 |
|---|---|---|
| `--warm` | `oklch(0.78 0.13 55)` | 주의·강조 (별점, 강조 underline) |
| `--warm-soft` | `oklch(0.95 0.04 70)` | warm 배경 틴트 |
| `--warm-deep` | `oklch(0.55 0.15 50)` | warm 텍스트 (rare) |
| `--green` | `oklch(0.62 0.13 155)` | 성공·상태 OK (pulse dot, checkmark) |
| `--green-soft` | `oklch(0.94 0.04 155)` | green 배경 틴트 |
| `--green-deep` | `oklch(0.42 0.10 155)` | green 아이콘 색 |

### 2.5 System (titlebar 등 OS-style)

OS 신호등을 흉내내는 곳 전용. 다른 어떤 곳에도 쓰지 않는다.

| 토큰 | 값 | 용도 |
|---|---|---|
| `--sys-red` | `oklch(0.78 0.13 30)` | titlebar close |
| `--sys-yellow` | `oklch(0.83 0.12 80)` | titlebar minimize |
| `--sys-green` | `oklch(0.78 0.13 145)` | titlebar maximize |

### 2.6 Code Syntax

| 토큰 | 값 | 용도 |
|---|---|---|
| `--code-key` | `--accent` 재사용 | keyword |
| `--code-str` | `--green` 재사용 | string |
| `--code-fn` | `oklch(0.55 0.16 30)` | function name |
| `--code-com` | `--ink-3` 재사용 | comment |

### 2.7 Shadow

| 토큰 | 값 | 용도 |
|---|---|---|
| `--shadow-card` | `0 20px 40px -24px oklch(0.20 0.012 265 / 0.18)` | 일반 카드 hover lift |
| `--shadow-card-lg` | `0 30px 60px -28px oklch(0.20 0.012 265 / 0.22)` | 서비스 카드 hover |
| `--shadow-hero` | `0 30px 60px -30px oklch(0.20 0.012 265 / 0.18), 0 10px 24px -16px oklch(0.20 0.012 265 / 0.12)` | Hero visual 카드 |
| `--shadow-featured` | `0 30px 60px -28px oklch(0.20 0.012 265 / 0.5)` | 강조 가격 카드 |

---

## 3. Typography

### 3.1 Font Families

```css
--font-sans: Pretendard Variable    /* 본문·헤딩 — Korean + Latin */
--font-mono: JetBrains Mono          /* 라벨·메타·코드 — 데이터 시그널 */
```

> **2026-06-06 정정**: 기존 `--font-jetbrains` 변수에 Inter(sans-serif)가 잘못 들어가 있어, `.mono` 클래스 어디서도 실제 mono가 렌더링되지 않던 문제 수정. 진짜 JetBrains Mono로 교체함.

### 3.2 Font Size Scale (모두 `clamp()` 반응형)

| 토큰 | 값 | 용도 |
|---|---|---|
| `--fs-display` | `clamp(40px, 6.2vw, 76px)` | Hero h1 |
| `--fs-h1` | `clamp(34px, 4.6vw, 60px)` | Contact big h2 |
| `--fs-h2` | `clamp(30px, 3.6vw, 46px)` | 섹션 헤드 h2 |
| `--fs-h3` | `22px` | 카드 제목 |
| `--fs-h4` | `18px` | sub 카드 제목 (process) |
| `--fs-body-lg` | `clamp(16px, 1.5vw, 18px)` | Hero sub, FAQ answer |
| `--fs-body` | `15px` | 본문 |
| `--fs-sm` | `14px` | 작은 본문, 카드 설명 |
| `--fs-xs` | `13px` | nav, footer |
| `--fs-mono` | `13px` | 일반 mono 텍스트 |
| `--fs-mono-sm` | `12px` | 라벨 mono |
| `--fs-mono-xs` | `11px` | 메타 mono |

### 3.3 라인 / 자간

| 용도 | line-height | letter-spacing |
|---|---|---|
| Body | 1.55 | 0 |
| H1 / H2 / H3 / H4 | 1.12 | -0.025em |
| `--fs-display` Hero | 1.04 | -0.035em |
| Mono / 라벨 | 1.4 | 0.04em (uppercase) |

### 3.4 Weight

400 (regular) · 500 (medium) · 600 (semibold).
**Pretendard Variable이므로 700 이상도 가능하지만 사용 금지.** 굵기가 강조가 되어선 안 됨.

---

## 4. Spacing & Radius

### 4.1 Spacing (8px 그리드)

```
--space-0:  0
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-7:  28px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-14: 56px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

**규칙**: 새 padding/gap을 쓸 때 위 스케일 외 값을 쓰지 않는다. 단, 카드 내부 마진 같은 작은 조정은 `--space-1` 단위(4px) 범위에서만 허용.

### 4.2 Container & Section

| 토큰 | 값 | 용도 |
|---|---|---|
| `--container-max` | `1180px` | `.wrap` max-width |
| `--container-pad` | `28px` (mobile `20px`) | `.wrap` 좌우 패딩 |
| `--section-py` | `120px` (mobile `80px`) | 일반 섹션 상하 패딩 |

### 4.3 Radius

```
--radius-sm: 6px       /* 인풋, 작은 배지 */
--radius-md: 10px      /* 버튼, 작은 카드 */
--radius-lg: 14px      /* 아이콘 박스 */
--radius-xl: 18px      /* why-card */
--radius-2xl: 20px     /* svc-card, price-card */
--radius-round: 999px  /* pill, dot */
```

---

## 5. Motion

### 5.1 Duration

```
--dur-fast:   150ms    /* hover color, opacity */
--dur-base:   250ms    /* hover transform, shadow */
--dur-slow:   400ms    /* accordion, layout shift */
--dur-reveal: 800ms    /* scroll reveal */
--dur-draw:  1400ms    /* hero underline draw */
```

### 5.2 Easing

```
--ease-out:    cubic-bezier(.2, .7, .2, 1)     /* 표준 */
--ease-draw:   cubic-bezier(.6, .05, .2, 1)    /* hero underline */
--ease-bounce: cubic-bezier(.34, 1.56, .64, 1) /* 강조 (rare) */
```

### 5.3 Pattern

| 인터랙션 | 값 |
|---|---|
| 링크/텍스트 hover 색 | `transition: color var(--dur-fast)` |
| 카드 hover lift | `transition: transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base)` + `translateY(-3px~-6px)` |
| 버튼 hover | `transition: var(--dur-fast)` + `translateY(-1px)` (max) |
| 아코디언 open | `max-height var(--dur-slow) var(--ease-out)` |
| Scroll reveal | `opacity var(--dur-reveal) var(--ease-out), transform var(--dur-reveal) var(--ease-out)` — staggered `data-d="1~4"` (각 80ms 지연) |

### 5.4 Reduced Motion

`@media (prefers-reduced-motion: reduce)` — keyframe 애니메이션(`float`, `float2`, `float3`, `scroll`, `blink`, `pulse`, `draw`)을 무력화한다. reveal은 즉시 표시.

---

## 6. Usage Examples

### ❌ 잘못된 예

```css
.my-card {
  padding: 30px 26px;                          /* 임의값 */
  background: oklch(0.987 0.005 90 / 0.78);    /* raw oklch */
  box-shadow: 0 20px 40px rgba(0,0,0,0.18);    /* rgb */
  transition: all 0.32s ease-in-out;           /* 임의 duration/easing */
}
```

### ✅ 올바른 예

```css
.my-card {
  padding: var(--space-7) var(--space-6);
  background: var(--bg-card);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur-base) var(--ease-out);
}
```

---

## 7. Adding New Tokens

새 토큰 추가는 자유롭지만:

1. **명명**: 의미 기반 (`--shadow-featured`), 값 기반 금지 (`--shadow-30-60`)
2. **위치**: `app/globals.css`의 `:root` 안, 카테고리에 맞춰 배치
3. **문서**: 이 파일의 해당 섹션 표에 한 줄 추가
4. **단발 색은 토큰화 금지**: 한 곳에서만 쓰이고 의미가 좁으면 그냥 인라인 — 토큰은 재사용·일관성을 위한 도구
