import type { Transition } from "framer-motion";

export const entranceEase: [number, number, number, number] = [
  0.22,
  1,
  0.36,
  1,
];

export const exitEase: [number, number, number, number] = [0.4, 0, 1, 1];

export const entranceTransition: Transition = {
  duration: 0.55,
  ease: entranceEase,
};

export const quickTransition: Transition = {
  duration: 0.24,
  ease: entranceEase,
};

export const exitTransition: Transition = {
  duration: 0.18,
  ease: exitEase,
};

export const listStagger = 0.04;
