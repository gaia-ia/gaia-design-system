# @gaia-dev/theme

Os tokens do GAIA Design System: cor, canto, letra, sombra e duração, em variáveis CSS com os nomes do [shadcn/ui](https://ui.shadcn.com/docs/theming). É um arquivo CSS, sem JavaScript.

[Ver todos os tokens](https://gaia-ia.github.io/gaia-design-system/tokens/) · [Componentes](https://www.npmjs.com/package/@gaia-dev/ui)

## Instalar

```bash
yarn add @gaia-dev/theme
```

Importe uma vez, na entrada do app:

```tsx
import "@gaia-dev/theme/index.css";
```

## Usar no seu CSS

```css
.destaque {
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
}
```

Toda cor de fundo tem um par `-foreground`, para o texto que vai em cima dela.

| Grupo                    | Tokens                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| Superfícies              | `--background`, `--card`, `--popover`, `--muted`, `--accent`                                            |
| Texto, do forte ao fraco | `--foreground-strong`, `--foreground`, `--foreground-soft`, `--muted-foreground`, `--foreground-subtle` |
| Ação                     | `--primary`, `--secondary`, `--destructive`                                                             |
| Status                   | `--success`, `--warning`, `--info`                                                                      |
| Linhas e foco            | `--border`, `--input`, `--ring`                                                                         |
| Gráficos                 | `--chart-1` a `--chart-5`                                                                               |
| Forma e letra            | `--radius-*`, `--shadow-*`, `--font-*`, `--text-*`                                                      |
| Tamanho e espaço         | `--control`, `--control-xs`, `-sm`, `-lg`, `--space-*`, `--icon`                                        |

## Mudar o visual

Troque os valores depois do import. De `--primary` saem a versão suave, o anel de foco, a sidebar e o primeiro gráfico. `light-dark()` leva o valor do claro e o do escuro, e `--radius` ajusta os outros cantos.

```css
@import "@gaia-dev/theme/index.css";

:root {
  --primary: light-dark(#1e4fb8, #8db0ff);
  --primary-hover: light-dark(#183f94, #a9c3ff);
  --radius: 0.75rem;
}
```

## Claro e escuro

A página segue o sistema da pessoa. Para forçar um modo, use a classe `.light` ou `.dark` na página toda ou só em um trecho:

```html
<section class="dark">…</section>
```

## Bom saber

- **Fontes:** Inter e JetBrains Mono vêm no pacote, nada é pedido ao Google. Para usar outra, troque `--font-sans` ou `--font-mono`; o navegador só baixa a fonte que a página usa.
- **Navegadores:** `light-dark()` pede Chrome 123, Firefox 120 ou Safari 17.5, ou mais novos.
- **Vindo da versão 2:** os tokens `--color-*` saíram. `@gaia-dev/theme/legacy.css` recria os nomes antigos enquanto você migra; a [tabela de equivalência](https://github.com/gaia-ia/gaia-design-system/blob/main/packages/theme/MIGRATION.md) mostra o nome novo de cada um.

## Licença

MIT
