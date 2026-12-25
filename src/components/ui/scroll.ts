import Lenis from "lenis";

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  // respect the "reduce motion" system setting
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export const go = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (!lenis) return el.scrollIntoView();
  const headerHeight = 80;
  lenis.scrollTo(
    el.getBoundingClientRect().top + window.scrollY - headerHeight,
  );
};
