import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div>
          <div style={{ color: "var(--ink)", fontWeight: 500, marginBottom: 6 }}>{SITE_CONFIG.name}</div>
          <div className="mono">© 2026 — 사업자등록번호 000-00-00000</div>
        </div>
        <div className="cols">
          <div>
            <div className="mono" style={{ color: "var(--ink-3)", marginBottom: 8 }}>CONTACT</div>
            <div style={{ color: "var(--ink-2)" }}>{SITE_CONFIG.email}</div>
          </div>
          <div>
            <div className="mono" style={{ color: "var(--ink-3)", marginBottom: 8 }}>RESPONSE TIME</div>
            <div style={{ color: "var(--ink-2)" }}>평일 9–18시 / 평균 2시간 이내</div>
          </div>
          <div>
            <div className="mono" style={{ color: "var(--ink-3)", marginBottom: 8 }}>LOCATION</div>
            <div style={{ color: "var(--ink-2)" }}>서울, 대한민국</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
