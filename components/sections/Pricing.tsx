"use client";

import { motion } from "framer-motion";
import { CheckCircle, X, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PRICING_PLANS } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Pricing() {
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
            label="Pricing"
            title="투명한 가격표"
            subtitle="숨겨진 비용 없이, 처음부터 명확하게 안내드립니다."
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3 md:items-start"
        >
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className={`relative flex flex-col rounded-xl border p-7 ${
                plan.highlighted
                  ? "border-indigo-500 bg-slate-900 shadow-lg shadow-indigo-500/10 md:-mt-4 md:pb-11"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-medium text-slate-400">{plan.name}</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-50">
                  {plan.price}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={11} />
                  {plan.duration}
                </p>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature.label}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-slate-400">{feature.label}</span>
                    {feature.included === false ? (
                      <X size={14} className="shrink-0 text-slate-600" />
                    ) : feature.included === true ? (
                      <CheckCircle size={14} className="shrink-0 text-indigo-400" />
                    ) : (
                      <span className="text-xs font-medium text-indigo-300">
                        {feature.included}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <Button
                as="a"
                href={plan.ctaHref}
                variant={plan.highlighted ? "primary" : "outline"}
                className="w-full justify-center"
              >
                {plan.ctaLabel}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
