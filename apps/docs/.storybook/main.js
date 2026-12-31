const { dirname, join, resolve } = require("path");

function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, "package.json")));
}

const config = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/*.stories.tsx",
    "../stories/**/*.stories.tsx",
  ],
  staticDirs: ["../public"],
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-essentials"),
  ],
  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {},
  },
  core: {},
  async viteFinal(config, { configType }) {
    return {
      ...config,
      // No ar, o site (apps/site) fica na raiz e o Storybook em /storybook/.
      base: configType === 'PRODUCTION' ? '/gaia-design-system/storybook/' : '/',
      define: { "process.env": {} },
      // O "Show code" usa o nome dos componentes; sem isto o build os encurta.
      esbuild: { ...config.esbuild, keepNames: true },
      resolve: {
        alias: [
          // Código-fonte, e não o `dist` publicado: a mudança aparece na hora.
          {
            find: "@gaia-dev/ui",
            replacement: resolve(__dirname, "../../../packages/ui/src/index.ts"),
          },
          {
            find: "ui",
            replacement: resolve(__dirname, "../../../packages/ui/"),
          },
        ],
      },
    };
  },
  docs: {
    autodocs: true,
  },
};

module.exports = config;
