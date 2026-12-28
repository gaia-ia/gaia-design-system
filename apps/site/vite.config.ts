import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { notFound, type PageMeta, pages } from "./src/pageMeta";

const dist = resolve(__dirname, "dist");
const storybook = resolve(__dirname, "../docs/storybook-static");

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * O GitHub Pages só serve arquivos. Cada rota ganha o próprio HTML, com título
 * e descrição, e o Storybook já pronto entra em `/storybook/`.
 */
const staticPages = (): Plugin => ({
  name: "static-pages",
  apply: "build",
  closeBundle() {
    const template = readFileSync(resolve(dist, "index.html"), "utf8");
    const write = (file: string, { title, description }: PageMeta) => {
      const html = template
        .replace(/<title>.*<\/title>/, `<title>${escape(title)}</title>`)
        .replace(
          /<meta name="description" content="" \/>/,
          [
            `<meta name="description" content="${escape(description)}" />`,
            `<meta property="og:title" content="${escape(title)}" />`,
            `<meta property="og:description" content="${escape(description)}" />`,
          ].join("\n    "),
        );
      const target = resolve(dist, file);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, html);
    };

    pages.forEach((page) => write(`.${page.path}/index.html`, page));
    write("404.html", notFound);

    if (existsSync(storybook)) {
      cpSync(storybook, resolve(dist, "storybook"), { recursive: true });
    } else {
      this.warn("Storybook sem build: o site saiu sem /storybook/.");
    }
  },
});

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/gaia-design-system/" : "/",
  plugins: [react(), staticPages()],
  resolve: {
    // O @gaia-dev/ui vem do código-fonte: sem isto, cada um usaria o seu.
    dedupe: ["react", "react-dom", "react-router-dom", "recharts"],
  },
  server: { port: 3003 },
  preview: { port: 3003 },
}));
