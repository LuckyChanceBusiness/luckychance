"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, Banknote, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES, HERO } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            label="Services"
            title="이런 서비스를 만들어 드립니다"
            subtitle="아이디어의 종류에 관계없이, 요구사항에 맞는 적절한 기술로 구현합니다."
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-2"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-xl border border-slate-800 bg-slate-900 overflow-hidden hover:border-indigo-500/40 transition-colors"
            >
              {/* Mock image area */}
              <div className="relative h-44 w-full bg-slate-800">
                <Image
                  src={service.mockImage}
                  alt={`${service.title} 예시 화면`}
                  fill
                  className="object-cover opacity-60"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-medium text-slate-300 border border-slate-700">
                  {service.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="mb-2 text-base font-semibold text-slate-100">
                  {service.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {service.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Banknote size={12} />
                      {service.priceRange}
                    </span>
                  </div>
                  <a
                    href={HERO.ctaPrimary.href}
                    className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    문의하기 <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
