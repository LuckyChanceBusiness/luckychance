"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type ButtonAsButton = SharedProps & HTMLMotionProps<"button"> & { as?: "button" };
type ButtonAsAnchor = SharedProps & HTMLMotionProps<"a"> & { as: "a" };
type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-500 border border-indigo-600",
  outline:
    "bg-transparent text-slate-200 hover:text-white border border-slate-600 hover:border-slate-400",
  ghost:
    "bg-transparent text-slate-400 hover:text-slate-200 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", ...rest } = props;

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (props.as === "a") {
    const { as: _as, variant: _v, size: _s, ...anchorRest } = props as ButtonAsAnchor;
    return (
      <motion.a
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={baseClass}
        {...anchorRest}
      />
    );
  }

  const { as: _as, variant: _v, size: _s, ...btnRest } = props as ButtonAsButton;
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={baseClass}
      {...btnRest}
    />
  );
}
