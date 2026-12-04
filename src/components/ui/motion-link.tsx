"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type MotionLinkProps = HTMLMotionProps<"a">;

export function MotionLink({ children, ...props }: MotionLinkProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.a>
  );
}
