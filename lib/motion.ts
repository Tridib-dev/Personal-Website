export const ease = {
  editorial: [0.65, 0, 0.35, 1] as const,
  out: [0.22, 1, 0.36, 1] as const,
};

export const duration = { fast : 0.2 , base : 0.5 , slow : 0.9 };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia('(prefers-reduced-motion: reduce)').matches;