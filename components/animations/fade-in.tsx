"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// ─── Shared easing curve ─────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;

// ─── FadeIn ──────────────────────────────────────────────────────────────────
interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export function FadeIn({ children, delay = 0, direction = "up", className }: FadeInProps) {
  const directions = {
    up: { y: 24 },
    down: { y: -24 },
    left: { x: 24 },
    right: { x: -24 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerContainer ────────────────────────────────────────────────────────
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  /** Extra delay before the cascade begins (use to sync with splash exit) */
  delay?: number;
  /** Controls whether cascade has started. Pass !loading from parent. */
  isVisible?: boolean;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.12,
  delay = 0,
  isVisible = true,
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerItem ─────────────────────────────────────────────────────────────
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  /** Optional additional delay on top of the parent stagger */
  extraDelay?: number;
}

export function StaggerItem({ children, className, extraDelay = 0 }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.75,
            ease: EASE,
            delay: extraDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── InnerStagger (for skills tags, hero sub-elements, project cards) ─────────
interface InnerStaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delay?: number;
}

export function InnerStagger({
  children,
  className,
  staggerDelay = 0.07,
  delay = 0,
}: InnerStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── InnerStaggerItem ─────────────────────────────────────────────────────────
interface InnerStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function InnerStaggerItem({ children, className }: InnerStaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

