# Migração dos tokens: v2 → v3 (padrão shadcn)

O `@gaia-dev/theme` 3 troca as escalas numeradas (`--color-text-900`,
`--color-background-200`…) por tokens semânticos no padrão do
[shadcn/ui](https://ui.shadcn.com/docs/theming). Todo token de fundo tem um
`-foreground` para o texto em cima dele.

Para migrar um app aos poucos, importe também `@gaia-dev/theme/legacy.css`:
ele recria os nomes antigos apontando para os novos. Remova quando o app não
usar mais nenhum `--color-*`.

## Tabela de equivalência

| Antigo                                                     | Novo                                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------- |
| `--color-text-950`, `-900` (título)                        | `--foreground-strong`                                            |
| `--color-text-800` (texto corrido)                         | `--foreground` (ou `--card-foreground` / `--popover-foreground`) |
| `--color-text-700`, `-600`                                 | `--foreground-soft`                                              |
| `--color-text-500`                                         | `--muted-foreground`                                             |
| `--color-text-400`, `-300`, `-200` (placeholder, disabled) | `--muted-foreground`                                             |
| `--color-text-100`, `-50` (texto sobre fundo escuro)       | `--background` ou `--primary-foreground`                         |
| `--color-surface-canvas`, `--color-background-50` (página) | `--background`                                                   |
| `--color-surface-raised`, `--color-background-50` (card)   | `--card`                                                         |
| `--color-background-50` (menu, popover, dialog)            | `--popover`                                                      |
| `--color-surface-muted`, `--color-background-100`          | `--muted`                                                        |
| `--color-background-200` (fundo de controle)               | `--secondary` / `--muted`                                        |
| `--color-background-200`, `-300` (hover de item/linha)     | `--accent`                                                       |
| `--color-row-hover`                                        | `--accent`                                                       |
| `--color-background-300`, `--color-border-subtle`          | `--border`                                                       |
| `--color-background-400`, `--color-border-field`           | `--input`                                                        |
| `--color-border-field-hover`                               | `--input-hover`                                                  |
| `--color-background-800`…`-950` (superfície invertida)     | `--foreground-strong` (texto em `--background`)                  |
| `--color-control`                                          | `--secondary`                                                    |
| `--color-control-hover`                                    | `--secondary-hover`                                              |
| `--color-control-active`                                   | `--card`                                                         |
| `--color-primary-fill`, `--color-primary-400`…`-700`       | `--primary`                                                      |
| `--color-primary-fill-hover`                               | `--primary-hover`                                                |
| `--color-on-primary`                                       | `--primary-foreground`                                           |
| `--color-primary-50`, `-100`, `-200`                       | `--primary-soft` (texto: `--primary-soft-foreground`)            |
| foco (`outline` laranja)                                   | `--ring`                                                         |
| `--color-alert-error-500`                                  | `--destructive`                                                  |
| `--color-alert-error-50`, `--color-danger-soft`            | `--destructive-soft`                                             |
| `--color-danger-soft-text`                                 | `--destructive-soft-foreground`                                  |
| `--color-danger-soft-hover`, `--color-danger-soft-border`  | `--destructive-soft` + `color-mix` / `--destructive`             |
| `--color-alert-success-*`                                  | `--success`, `--success-soft`, `--success-soft-foreground`       |
| `--color-alert-warning-*`                                  | `--warning`, `--warning-soft`, `--warning-soft-foreground`       |
| `--color-alert-info-*`, `--color-accent-*` (azul)          | `--info`, `--info-soft`, `--info-soft-foreground`                |
| `--color-fixed-white` / `--color-fixed-black`              | `#fff` / `#000` só onde a cor não muda com o tema                |
| `--font-body`                                              | `--font-sans`                                                    |
| `--font-heading`, `--font-mono`                            | iguais                                                           |

## Tokens novos (não havia equivalente)

| Grupo        | Tokens                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Raio         | `--radius` (base) e `--radius-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-full`                                                               |
| Sombra       | `--shadow-xs`, `-sm`, `-md`, `-lg`, `-xl`                                                                                                    |
| Cor de texto | `--foreground-strong`, `--foreground-soft`, `--foreground-subtle`                                                                            |
| Texto        | `--text-xs` … `--text-5xl`, `--font-weight-*`, `--leading-*`, `--tracking-tight`                                                             |
| Foco         | `--ring`, `--ring-width`, `--ring-offset`                                                                                                    |
| Movimento    | `--duration-fast`, `-normal`, `-slow`, `--ease-out`, `--ease-in-out`                                                                         |
| Overlay      | `--overlay`                                                                                                                                  |
| Gráficos     | `--chart-1` … `--chart-5`                                                                                                                    |
| Sidebar      | `--sidebar`, `--sidebar-foreground`, `--sidebar-primary(-foreground)`, `--sidebar-accent(-foreground)`, `--sidebar-border`, `--sidebar-ring` |

Raios fixos antigos: 2px → `--radius-xs`, 4px → `--radius-sm`, 6px →
`--radius-md`, 8px → `--radius-lg`, 12px → `--radius-xl`, 16px →
`--radius-2xl`, 9999px/50% → `--radius-full`.

## Regras para componentes

1. Nenhuma cor, raio, sombra, fonte ou duração fixa no CSS dos componentes:
   sempre um token. Exceções: `transparent`, `currentColor`, `inherit` e as
   variáveis do Radix (`--radix-*`).
2. Foco visível igual em todo lugar:
   `outline: var(--ring-width) solid var(--ring); outline-offset: var(--ring-offset);`
3. Erro em campo: `[aria-invalid="true"] { border-color: var(--destructive); }`.
4. Desabilitado: `opacity: 0.5; pointer-events: none;` (ou `cursor: not-allowed`).
