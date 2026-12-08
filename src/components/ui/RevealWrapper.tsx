"use client";

import React, { ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  as?: ElementType;
  id?: string;
}

export default function RevealWrapper({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  threshold,
  once = true,
  as: Component = motion.div,
  id,
}: RevealWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  const motionComponent =
    typeof Component === "string"
      ? (motion as unknown as Record<string, ElementType>)[Component] || motion.div
      : Component;

  const Tag = motionComponent as typeof motion.div;

  return (
    <Tag
      id={id}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{
        once,
        amount: threshold ?? "some",
      }}
      transition={{
        duration: shouldReduceMotion ? 0.35 : duration,
        delay,
        ease: shouldReduceMotion ? "easeOut" : [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
