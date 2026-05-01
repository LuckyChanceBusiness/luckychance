import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 px-6 py-8">
      <div className="mx-auto max-w-5xl flex flex-col items-center justify-between gap-3 text-xs text-slate-600 sm:flex-row">
        <p>
          {/* TODO: 실제 사업자 정보 교체 */}
          {SITE_CONFIG.name} · 대표 {SITE_CONFIG.representativeName} · {SITE_CONFIG.phone} · {SITE_CONFIG.email}
        </p>
        <p>© {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
