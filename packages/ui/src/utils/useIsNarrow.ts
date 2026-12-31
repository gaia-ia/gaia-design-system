import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

/**
 * Whether the window is narrower than `width`. Re-renders only when the answer
 * changes, not on every resize. On the server it is `false`.
 *
 * Reads `innerWidth` instead of `matchMedia` so that apps can simulate a phone
 * in jsdom, which has no `matchMedia`.
 *
 * @param width - Limit in pixels (exclusive).
 * @returns `true` while the window is narrower than `width`.
 *
 * @example
 * const isMobile = useIsNarrow(768);
 */
export function useIsNarrow(width: number): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < width,
    () => false,
  );
}
