"use client";

import { motion } from "framer-motion";
import { Zap, Blocks, UserCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_FAST_ITEMS } from "@/lib/constants";

const iconMap = {
  Zap: Zap,
  Blocks: Blocks,
  UserCheck: UserCheck,
} as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function WhyFast() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            label="Why Us"
            title="왜 빠르고, 왜 합리적인가요?"
            subtitle="단순히 싸고 빠른 게 아닙니다. AI 워크플로우로 구조적 효율을 만들어냅니다."
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {WHY_FAST_ITEMS.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="rounded-xl border border-slate-800 bg-slate-900 p-7 transition-colors hover:border-indigo-500/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10">
                  <Icon size={20} className="text-indigo-400" />
                </div>
                <h3 className="mb-3 text-base font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
