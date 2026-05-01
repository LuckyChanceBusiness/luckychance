"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Process() {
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
            label="Process"
            title="작업 프로세스"
            subtitle="처음 문의부터 배포까지, 각 단계를 투명하게 진행합니다."
          />
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="hidden md:grid md:grid-cols-5 md:gap-4"
        >
          {PROCESS_STEPS.map((step, index) => (
            <motion.div key={step.step} variants={itemVariants} className="relative flex flex-col items-center text-center">
              {/* Connector line */}
              {index < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute top-5 left-[calc(50%+20px)] right-0 h-px bg-slate-800"
                />
              )}
              {/* Step circle */}
              <div className="relative z-10 mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-indigo-500 bg-slate-950 text-sm font-bold text-indigo-400">
                {step.step}
              </div>
              <p className="mb-1 text-sm font-semibold text-slate-100">{step.title}</p>
              <p className="mb-2 text-xs leading-relaxed text-slate-500">{step.description}</p>
              <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400">
                {step.duration}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile: vertical timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-0 md:hidden"
        >
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              variants={itemVariants}
              className="flex gap-4"
            >
              {/* Left: circle + line */}
              <div className="flex flex-col items-center">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-indigo-500 bg-slate-950 text-xs font-bold text-indigo-400">
                  {step.step}
                </div>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="mt-1 flex-1 w-px bg-slate-800 min-h-[2rem]" />
                )}
              </div>
              {/* Right: content */}
              <div className="pb-8 pt-1">
                <p className="mb-0.5 text-sm font-semibold text-slate-100">{step.title}</p>
                <p className="mb-1 text-xs leading-relaxed text-slate-500">{step.description}</p>
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400">
                  {step.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
