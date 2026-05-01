"use client";

import { motion } from "framer-motion";
import { MessageSquare, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONTACT_LINKS } from "@/lib/constants";

// Kakao icon as inline SVG (lucide doesn't have it)
function KakaoIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 3C6.477 3 2 6.477 2 10.8c0 2.74 1.524 5.148 3.84 6.614l-.98 3.605a.2.2 0 00.302.216l4.163-2.77A11.86 11.86 0 0012 18.6c5.523 0 10-3.477 10-7.8S17.523 3 12 3z" />
    </svg>
  );
}

export function Contact() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      {/* Background gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(79,70,229,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-indigo-400 uppercase">
            Contact
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-50 md:text-4xl lg:text-5xl">
            지금 무료 견적을
            <br />
            받아보세요
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400">
            부담 없이 편하게 연락주세요. 요구사항을 들은 후 24시간 내에 견적을 회신합니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          {/* Primary CTA — Soomgo */}
          <Button
            as="a"
            href={CONTACT_LINKS.soomgo} // TODO: 실제 숨고 링크 교체
            size="lg"
            className="w-full sm:w-auto"
          >
            <MessageSquare size={16} />
            숨고에서 문의하기
          </Button>

          {/* Kakao OpenChat */}
          <Button
            as="a"
            href={CONTACT_LINKS.kakao} // TODO: 실제 카카오 오픈채팅 링크 교체
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
            style={{ color: "#FEE500", borderColor: "#FEE500", opacity: 0.9 }}
          >
            <KakaoIcon />
            카카오톡 오픈채팅
          </Button>

          {/* Email */}
          <Button
            as="a"
            href={CONTACT_LINKS.email} // TODO: 실제 이메일 교체
            size="lg"
            variant="ghost"
            className="w-full sm:w-auto"
          >
            <Mail size={16} />
            이메일로 보내기
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
