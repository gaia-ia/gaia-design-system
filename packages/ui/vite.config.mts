import { resolve } from "node:path";

import { defineConfig, type Plugin } from "vite";

/**
 * O pacote sai com um arquivo por módulo: o app só leva o JS e o CSS dos
 * componentes que usa. Cada módulo importa o próprio CSS, e os que usam React
 * levam `"use client"` (Next.js App Router).
 */
const perModuleOutput = (): Plugin => ({
  name: "per-module-output",
  generateBundle(_, bundle) {
    for (const [file, chunk] of Object.entries(bundle)) {
      if (chunk.type !== "chunk") continue;
      const depth = file.split("/").length - 1;
      const root = depth ? "../".repeat(depth) : "./";
      const css = [...(chunk.viteMetadata?.importedCss ?? [])];
      // O índice só reexporta: sem a diretiva, constantes seguem legíveis no servidor.
      const usesReact =
        !chunk.isEntry && chunk.imports.some((id) => !(id in bundle));

      chunk.code = [
        usesReact ? '"use client";\n' : "",
        ...css.map((name) => `import "${root}${name}";\n`),
        chunk.code.replace(/^\s*["']use client["'];?\n?/m, ""),
      ].join("");
    }
  },
});

export default defineConfig({
  plugins: [perModuleOutput()],
  esbuild: { jsx: "automatic" },
  build: {
    target: "es2020",
    minify: false,
    cssMinify: false,
    cssCodeSplit: true,
    lib: { entry: resolve(__dirname, "src/index.ts"), formats: ["es"] },
    rollupOptions: {
      // Tudo que não é arquivo do pacote fica como dependência do app.
      external: (id) => !/^[./\0]/.test(id),
      output: {
        preserveModules: true,
        preserveModulesRoot: resolve(__dirname, "src"),
        entryFileNames: "[name].js",
        assetFileNames: "css/[name]-[hash][extname]",
      },
    },
  },
});
