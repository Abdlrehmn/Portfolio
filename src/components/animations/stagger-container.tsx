"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { staggerContainerVariants, staggerItemVariants } from "@/components/animations/motion-variants";

interface StaggerContainerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

export function StaggerContainer({ children, ...props }: StaggerContainerProps) {
  const reduceMotion = useReducedMotion();
  return <motion.div initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.12 }} variants={staggerContainerVariants} {...props}>{children}</motion.div>;
}

export function StaggerItem({ children, ...props }: StaggerContainerProps) {
  return <motion.div variants={staggerItemVariants} {...props}>{children}</motion.div>;
}
