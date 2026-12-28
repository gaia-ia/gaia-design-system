const base = import.meta.env.BASE_URL;

export const REPO_URL = "https://github.com/gaia-ia/gaia-design-system";

/** No `yarn dev`, o Storybook roda na porta dele. */
export const STORYBOOK_URL = import.meta.env.DEV
  ? "http://localhost:6006/"
  : `${base}storybook/`;

export const storyUrl = (storyId: string) =>
  `${STORYBOOK_URL}?path=/docs/${storyId}`;

export const asset = (file: string) => `${base}${file}`;
