// Small browser checks, evaluated at call time (this is a client-only app).
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isTouchOnly = () => matchMedia('(hover: none)').matches;
