"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface StaggerContainerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.085, delayChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 1, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
};

export function StaggerContainer({ children, ...props }: StaggerContainerProps) {
  const reduceMotion = useReducedMotion();
  return <motion.div initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.12 }} variants={containerVariants} {...props}>{children}</motion.div>;
}

export function StaggerItem({ children, ...props }: StaggerContainerProps) {
  return <motion.div variants={itemVariants} {...props}>{children}</motion.div>;
}
