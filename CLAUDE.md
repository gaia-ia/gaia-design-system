# CLAUDE.md — gaia-design-system

## Workflow

- Plan mode only for architectural decisions or tasks with unclear scope
- Use subagents only when genuinely needed (multi-area exploration, parallel research)
- For straightforward tasks: read what's needed, make the change, verify
- If something goes sideways, stop and re-plan
- When given a bug: just fix it autonomously

## Core Principles

- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.

## Overview

Turborepo monorepo (Yarn workspaces) that publishes shared React components and design tokens for the Gaia product suite.

**Published packages:**

- `@gaia-dev/ui` — React component library
- `@gaia-dev/theme` — Design tokens as CSS custom properties

Current versions live in each package's `package.json` (`packages/ui/package.json`, `packages/theme/package.json`).

## Commands

```bash
yarn dev              # Dev mode for all packages (Turbo, watch)
yarn build            # Build all packages
yarn lint             # Lint all packages (--max-warnings 0)
yarn format           # Prettier (ts, tsx, md)
yarn changeset        # Create a version changeset
yarn version-packages # Apply changeset versions
yarn release          # Build + publish to npm
yarn preview-storybook # Serve built Storybook
```

Storybook runs on port **6006** via the `docs` app. The public site runs on port **3003** via the `site` app.

## Project Structure

```
apps/
  docs/                  # Storybook docs (private, not published)
    .storybook/          # Storybook config (main.js, preview.jsx)
    stories/             # Story files organized by category
  site/                  # Public site (landing, guide, gallery, tokens; Vite + React Router)
    src/catalog.ts       # One line per component: name, description, story id
    src/examples/        # One runnable example per component; the file is also the code shown
packages/
  ui/                    # @gaia-dev/ui — React components (published from `dist`, ESM; `site` and `docs` read `src`)
  theme/                 # @gaia-dev/theme — CSS tokens (index.css, no build)
  eslint-config/         # Shared ESLint config (private)
  typescript-config/     # Shared TypeScript configs (private)
```

## Component Conventions

Each component lives in its own folder under a category:

```
packages/ui/src/<category>/ComponentName/
  index.tsx            # Component implementation
  types.ts             # Props interface (ComponentNameProps)
  styles.module.css    # Scoped CSS Modules
```

**Categories:** `buttons/`, `general/`, `inputs/`, `typography/`, `utils/`

### Patterns

- Props interfaces named `ComponentNameProps`, extending native HTML attributes when applicable
- `React.FC<ComponentNameProps>` for component definitions
- Radix UI `Slot` + `asChild` prop for render delegation
- `clsx` utility (local, at `src/utils/clsx.ts`) for conditional class names
- CSS Modules with design tokens: `var(--primary)`, `var(--muted)`, etc.
- JSDoc on every component with `@component`, `@param`, `@returns`, `@example`
- All components and types re-exported from `packages/ui/src/index.ts`

### Naming

| What                    | Convention                  | Example                          |
| ----------------------- | --------------------------- | -------------------------------- |
| Component folders/files | PascalCase                  | `Button/index.tsx`               |
| Props interfaces        | PascalCase + `Props` suffix | `ButtonProps`                    |
| CSS Module classes      | camelCase                   | `.badgeRemoveBtn`                |
| Variant type values     | snake_case                  | `extra_large`, `small_body_bold` |
| Data attributes         | kebab-case                  | `data-slot="badge"`              |

## Storybook Conventions

Stories live in `apps/docs/stories/<category>/` (mirrors component categories).

```tsx
import { Component } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Component> = {
  title: "Components/<category>/ComponentName",
  component: Component,
  tags: ["autodocs"],
  argTypes: {
    propName: {
      control: { type: "text" },
      description: "Descrição em português", // Portuguese descriptions
    },
  },
};

export default meta;
type Story = StoryObj<typeof Component>;

export const Default: Story = {
  args: {
    /* ... */
  },
};
```

For **controlled/interactive components**, use a decorator with `useState`:

```tsx
const ComponentDecorator = (Story: StoryFn, context: StoryContext) => {
  const [value, setValue] = useState(context.args.value);
  return <Story args={{ ...context.args, value, onChange: setValue }} />;
};
```

## Public Site

`apps/site` is the GitHub Pages root (`/gaia-design-system/`); its build copies Storybook into `/storybook/`. Pushing to `main` publishes both.

- **New component**: add a line in `src/catalog.ts` and a file `src/examples/<slug>.tsx` (default export, no product or client names). Gallery, page, search and links come from those two.
- The Tokens page reads `packages/theme/index.css` directly: section titles and comments there become the page.
- The site is styled only with the design system's tokens and components.

## CSS & Theming

- **shadcn/ui as the reference**: component names, parts, variants and `data-slot` follow shadcn; styling is CSS Modules (no Tailwind).
- **Design tokens** live only in `packages/theme/index.css` (shadcn naming). Designers change the look there; components never hardcode colors, radii, shadows, fonts or durations.
  - Colors (each background has a `-foreground` pair): `--background`, `--foreground`, `--card`, `--popover`, `--primary` (+ `-hover`, `-soft`, `-soft-foreground`), `--secondary` (+ `-hover`), `--muted`, `--muted-foreground`, `--accent`, `--border`, `--input`, `--input-hover`, `--ring`, `--overlay`
  - Text hierarchy, strongest to weakest: `--foreground-strong` (titles, active item), `--foreground` (body, field values), `--foreground-soft` (descriptions under a title), `--muted-foreground` (captions, hints, placeholders), `--foreground-subtle` (decorative icons and separators only, 3:1)
  - Status: `--destructive`, `--success`, `--warning`, `--info` (each with `-foreground`, `-soft`, `-soft-foreground`; destructive also `-hover`)
  - Charts `--chart-1..5`; sidebar `--sidebar-*`
  - Shape/type/motion: `--radius` (derived `--radius-xs..2xl`, `--radius-full`), `--shadow-xs..xl`, `--font-sans|heading|mono`, `--text-xs..5xl`, `--font-weight-*`, `--ring-width`, `--ring-offset`, `--duration-*`, `--ease-*`
  - Size/space: `--control` (field and button height; `-xs`, `-sm`, `-lg`), `--space-*`, `--icon`, `--icon-sm`, `--text-field` (1rem on touch, so iOS does not zoom), `--z-overlay`
  - `--ring`, `--chart-1`, `--sidebar-primary*`, `--sidebar-ring` and `--primary-soft*` derive from `--primary`: rebranding is changing `--primary`, `--primary-hover` and `--primary-foreground`
- `DropdownMenu`, `ContextMenu` and `Menubar` share `packages/ui/src/utils/menu.module.css`.
- Fonts ship inside `packages/theme/fonts/` (declared in `fonts.css`); nothing loads from Google.
- Built-in texts default to Portuguese and can be overridden by props.
- Focus: `outline: var(--ring-width) solid var(--ring); outline-offset: var(--ring-offset)`. Invalid field: `[aria-invalid="true"] { border-color: var(--destructive) }`.
- Light/dark via CSS `light-dark()`; `.light` / `.dark` classes force a mode.
- Starting palette: "bronze" (ink `#1C2230`, background `#F6F7F9`, bronze `#9C4A22`; dark neutrals are graphite, background `#131211`); fonts Inter + JetBrains Mono.
- Old `--color-*` tokens (v5) → see `packages/theme/MIGRATION.md`; `@gaia-dev/theme/legacy.css` aliases them for apps mid-migration. Never use them inside `packages/ui`.

## Versioning & Release

Uses [Changesets](https://github.com/changesets/changesets):

1. `yarn changeset` — describe the change and bump type (patch/minor/major)
2. `yarn version-packages` — apply versions and generate changelogs
3. `yarn release` — build and publish to npm

## Key Dependencies

- **React 19**, **Radix UI** (headless primitives), **Lucide React** (icons)
- **cmdk** (command menu), **Embla Carousel**, **React Day Picker**, **Recharts**, **Vaul** (drawer)
- **Vite** (builds `packages/ui`: one JS and CSS file per module, `"use client"` added), **Tsup** (its types), **Storybook 8**, **Vite 5**, **TypeScript 5.5**
