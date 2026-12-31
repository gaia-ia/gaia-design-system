import { defineConfig } from "tsup";

// Só os tipos: o JS e o CSS saem do `vite build` (vite.config.mts).
export default defineConfig({
  entryPoints: ["src/index.ts"],
  format: ["esm"],
  dts: { only: true },
  outExtension: () => ({ dts: ".d.ts" }),
});
