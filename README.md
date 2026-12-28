# GAIA Design System

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="apps/site/public/gaia-logo-light.svg">
  <img src="apps/site/public/gaia-logo-dark.svg" alt="GAIA" width="166" height="48">
</picture>

Componentes React no padrão do [shadcn/ui](https://ui.shadcn.com), em CSS puro. Cores, cantos, letras e sombras ficam em um arquivo só: mude um token e a interface inteira acompanha.

[Site](https://gaia-ia.github.io/gaia-design-system/) · [Componentes](https://gaia-ia.github.io/gaia-design-system/componentes/) · [Tokens](https://gaia-ia.github.io/gaia-design-system/tokens/) · [Storybook](https://gaia-ia.github.io/gaia-design-system/storybook/)

| Pacote                              | O que traz                                    | npm                                                                                                   |
| ----------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`@gaia-dev/ui`](packages/ui)       | Os componentes                                | [![npm](https://img.shields.io/npm/v/@gaia-dev/ui)](https://www.npmjs.com/package/@gaia-dev/ui)       |
| [`@gaia-dev/theme`](packages/theme) | Os tokens: cor, canto, letra, sombra, duração | [![npm](https://img.shields.io/npm/v/@gaia-dev/theme)](https://www.npmjs.com/package/@gaia-dev/theme) |

## Usar em um app

```bash
yarn add @gaia-dev/theme @gaia-dev/ui
```

```tsx
import "@gaia-dev/theme/index.css"; // uma vez, na entrada do app

import { Button } from "@gaia-dev/ui";

export const App = () => <Button>Continuar</Button>;
```

O passo a passo, com claro e escuro e troca de tokens, está em [Como usar](https://gaia-ia.github.io/gaia-design-system/como-usar/).

## Desenvolver aqui

Você precisa do Node 22 e do Yarn 1.

```bash
yarn install
yarn dev
```

`yarn dev` abre o Storybook em http://localhost:6006 e o site em http://localhost:3003.

| Comando          | O que faz                                  |
| ---------------- | ------------------------------------------ |
| `yarn build`     | Gera os pacotes, o Storybook e o site      |
| `yarn lint`      | Confere o código de todos os pacotes       |
| `yarn format`    | Formata os arquivos                        |
| `yarn changeset` | Registra uma mudança para a próxima versão |

### Pastas

```
packages/
  ui/        componentes (@gaia-dev/ui)
  theme/     tokens (@gaia-dev/theme)
apps/
  site/      site público
  docs/      Storybook
```

### Mudar o visual

Edite [`packages/theme/index.css`](packages/theme/index.css). Os componentes só leem os tokens de lá: nenhum tem cor, canto, sombra ou letra fixa.

### Criar um componente

1. Crie `packages/ui/src/<categoria>/<Nome>/` com `index.tsx`, `types.ts` e `styles.module.css`, e exporte em `packages/ui/src/index.ts`.
2. Escreva a história em `apps/docs/stories/<categoria>/`.
3. Coloque no site: uma linha em `apps/site/src/catalog.ts` e um exemplo em `apps/site/src/examples/<slug>.tsx`.

As convenções de nome e código estão no [CLAUDE.md](CLAUDE.md). O repositório é público: use exemplos genéricos, sem nome de cliente ou de produto.

## Publicar uma versão

1. No PR da mudança, rode `yarn changeset` e inclua o arquivo gerado.
2. Depois do merge na `main`, o GitHub abre o PR "Version Packages".
3. O merge desse PR publica no npm.

O site e o Storybook são publicados a cada merge na `main`. Se o npm recusar a publicação, veja [docs/npm-publish.md](docs/npm-publish.md).

## Licença

MIT
