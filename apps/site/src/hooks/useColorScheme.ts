import { useCallback, useSyncExternalStore } from "react";

import { withTransition } from "../libs/transition";

export type ColorScheme = "light" | "dark";

const KEY = "color-scheme";
const CHANGE = "color-scheme-change";

const meta = () =>
  document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
const system = () => matchMedia("(prefers-color-scheme: dark)");
const systemScheme = (): ColorScheme => (system().matches ? "dark" : "light");

/** O modo na tela: o escolhido na página ou, sem escolha, o do sistema. */
const current = (): ColorScheme => {
  const chosen = meta()?.content;
  return chosen === "light" || chosen === "dark" ? chosen : systemScheme();
};

const apply = (stored: string | null) => {
  const element = meta();
  if (element) element.content = stored ?? "light dark";
  window.dispatchEvent(new Event(CHANGE));
};

const subscribe = (notify: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) apply(event.newValue);
  };
  const media = system();
  window.addEventListener(CHANGE, notify);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", notify);
  return () => {
    window.removeEventListener(CHANGE, notify);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", notify);
  };
};

/**
 * Claro ou escuro. Igual ao sistema, nada fica salvo: a página volta a
 * acompanhar quando o sistema mudar.
 */
export const useColorScheme = () => {
  const scheme = useSyncExternalStore(subscribe, current);

  const setScheme = useCallback((next: ColorScheme) => {
    const stored = next === systemScheme() ? null : next;
    try {
      if (stored) localStorage.setItem(KEY, stored);
      else localStorage.removeItem(KEY);
    } catch {
      // Sem localStorage, a escolha vale só para esta visita.
    }
    withTransition(() => apply(stored));
  }, []);

  return [scheme, setScheme] as const;
};
