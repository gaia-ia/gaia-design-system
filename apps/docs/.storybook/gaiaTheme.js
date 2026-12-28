import { create } from "@storybook/theming";

/*
 * Tema da marca GAIA para a interface do Storybook (sidebar, barra) e para as
 * Docs. Usa os mesmos valores do @gaia-dev/theme; os dois modos acompanham o
 * seletor "Tema" da barra.
 */

const shared = {
  brandTitle: "GAIA Design System",
  brandUrl: "./",
  brandTarget: "_self",

  colorPrimary: "#9c4a22",
  colorSecondary: "#9c4a22",

  fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, monospace',

  appBorderRadius: 8,
  inputBorderRadius: 4,
};

export const gaiaLight = create({
  ...shared,
  base: "light",
  brandImage: "./gaia-logo-dark.svg",

  appBg: "#f0f2f5",
  appContentBg: "#f6f7f9",
  appPreviewBg: "#f6f7f9",
  appBorderColor: "#d8dce4",

  textColor: "#1c2230",
  textInverseColor: "#fdfdfc",
  textMutedColor: "#5c6475",

  barBg: "#fdfdfc",
  barTextColor: "#5c6475",
  barSelectedColor: "#9c4a22",
  barHoverColor: "#9c4a22",

  inputBg: "#fdfdfc",
  inputBorder: "#858e9e",
  inputTextColor: "#1c2230",
});

export const gaiaDark = create({
  ...shared,
  base: "dark",
  brandImage: "./gaia-logo-light.svg",

  appBg: "#1c2230",
  appContentBg: "#151a25",
  appPreviewBg: "#151a25",
  appBorderColor: "#3a4356",

  textColor: "#fafbfd",
  textInverseColor: "#1c2230",
  textMutedColor: "#a3abba",

  barBg: "#1c2230",
  barTextColor: "#a3abba",
  barSelectedColor: "#e8a57c",
  barHoverColor: "#e8a57c",

  inputBg: "#1c2230",
  inputBorder: "#6b7489",
  inputTextColor: "#fafbfd",
});

/** "Lado a lado" mostra os dois temas; a moldura fica no claro. */
export const themeFor = (mode) => (mode === "dark" ? gaiaDark : gaiaLight);
