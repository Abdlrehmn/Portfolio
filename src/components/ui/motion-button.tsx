"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type MotionButtonProps = HTMLMotionProps<"button">;

export function MotionButton({ children, ...props }: MotionButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
