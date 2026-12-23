import type { Transition, Variants } from "framer-motion";

export const motionEase = [0.22, 0.61, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.62,
  ease: motionEase,
};

export const revealVariants: Variants = {
  hidden: { opacity: 1, y: 22, rotateX: 7, transformPerspective: 1000 },
  visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000, transition: revealTransition },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075, delayChildren: 0.035 } },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 1, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: motionEase } },
};
