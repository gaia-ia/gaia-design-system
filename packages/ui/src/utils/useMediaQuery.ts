import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether a CSS media query matches. Re-renders only when the answer changes,
 * not on every resize. On the server (and where `matchMedia` is missing, as in
 * jsdom) it is `false`.
 *
 * @param query - The media query, e.g. `"(max-width: 767.98px)"`.
 * @returns `true` while the query matches.
 *
 * @example
 * const isMobile = useMediaQuery("(max-width: 767.98px)");
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia?.(query);
      list?.addEventListener("change", onChange);
      return () => list?.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(query).matches ?? false,
    () => false,
  );
}
