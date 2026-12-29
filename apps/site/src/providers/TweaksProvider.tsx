import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Os tokens que a pessoa pode mudar na página inicial. Eles vão no `<html>`,
 * então o site inteiro acompanha.
 */

type Pair = [light: string, dark: string];

type Palette = {
  id: string;
  label: string;
  primary: Pair;
  hover: Pair;
  soft: Pair;
  softForeground: Pair;
};

export const palettes: Palette[] = [
  {
    id: "bronze",
    label: "Bronze",
    primary: ["#9c4a22", "#e8a57c"],
    hover: ["#833d1b", "#f0b994"],
    soft: ["#f6e7de", "#3a2419"],
    softForeground: ["#7a3818", "#f0b994"],
  },
  {
    id: "azul",
    label: "Azul",
    primary: ["#1e4fb8", "#8db0ff"],
    hover: ["#183f94", "#a9c3ff"],
    soft: ["#dce7ff", "#1b2a4d"],
    softForeground: ["#1e4fb8", "#a9c3ff"],
  },
  {
    id: "verde",
    label: "Verde",
    primary: ["#176b45", "#6fd4a1"],
    hover: ["#115236", "#8fe0b6"],
    soft: ["#d9f2e4", "#15352a"],
    softForeground: ["#176b45", "#8fe0b6"],
  },
  {
    id: "vinho",
    label: "Vinho",
    primary: ["#96183c", "#f08da5"],
    hover: ["#7d1432", "#f5a8ba"],
    soft: ["#fbdce4", "#3d1a26"],
    softForeground: ["#96183c", "#f5a8ba"],
  },
  {
    id: "grafite",
    label: "Grafite",
    primary: ["#1c2230", "#faf9f7"],
    hover: ["#363e50", "#d9d6d1"],
    soft: ["#e9ecf1", "#2b2926"],
    softForeground: ["#1c2230", "#faf9f7"],
  },
];

export const fonts = [
  { id: "inter", label: "Inter", value: '"Inter", sans-serif' },
  { id: "georgia", label: "Georgia", value: "Georgia, serif" },
  { id: "mono", label: "JetBrains", value: '"JetBrains Mono", monospace' },
];

type Tweaks = { palette: string; radius: number; font: string };

const defaults: Tweaks = { palette: "bronze", radius: 0.5, font: "inter" };

export const lightDark = ([light, dark]: Pair) =>
  `light-dark(${light}, ${dark})`;

const pick = <T extends { id: string }>(list: T[], id: string) =>
  list.find((item) => item.id === id) ?? list[0];

/** Só o que mudou: o resto continua vindo do tema. */
const tokensFor = ({ palette, radius, font }: Tweaks) => {
  const color = pick(palettes, palette);
  return {
    ...(palette !== defaults.palette && {
      "--primary": lightDark(color.primary),
      "--primary-hover": lightDark(color.hover),
      "--primary-soft": lightDark(color.soft),
      "--primary-soft-foreground": lightDark(color.softForeground),
      "--ring": "var(--primary)",
      "--chart-1": "var(--primary)",
      "--sidebar-primary": "var(--primary)",
      "--sidebar-ring": "var(--primary)",
    }),
    ...(radius !== defaults.radius && { "--radius": `${radius}rem` }),
    ...(font !== defaults.font && { "--font-sans": pick(fonts, font).value }),
  };
};

type TweaksContextValue = Tweaks & {
  color: Palette;
  isChanged: boolean;
  /** O CSS para colar depois do import do tema. */
  css: string;
  change: (next: Partial<Tweaks>) => void;
  reset: () => void;
};

const TweaksContext = createContext<TweaksContextValue | null>(null);

export const TweaksProvider = ({ children }: { children: ReactNode }) => {
  const [tweaks, setTweaks] = useState(defaults);
  const tokens = useMemo(() => Object.entries(tokensFor(tweaks)), [tweaks]);

  useEffect(() => {
    const { style } = document.documentElement;
    tokens.forEach(([name, value]) => style.setProperty(name, value));
    return () => tokens.forEach(([name]) => style.removeProperty(name));
  }, [tokens]);

  const change = useCallback(
    (next: Partial<Tweaks>) => setTweaks((now) => ({ ...now, ...next })),
    [],
  );
  const reset = useCallback(() => setTweaks(defaults), []);

  const value = useMemo(
    () => ({
      ...tweaks,
      color: pick(palettes, tweaks.palette),
      isChanged: tokens.length > 0,
      css: `:root {\n${tokens.map(([name, text]) => `  ${name}: ${text};`).join("\n")}\n}`,
      change,
      reset,
    }),
    [tweaks, tokens, change, reset],
  );

  return (
    <TweaksContext.Provider value={value}>{children}</TweaksContext.Provider>
  );
};

export const useTweaks = () => {
  const context = useContext(TweaksContext);
  if (!context) throw new Error("useTweaks fora do TweaksProvider");
  return context;
};
