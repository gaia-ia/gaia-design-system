# @gaia-dev/ui

Componentes React no padrão do [shadcn/ui](https://ui.shadcn.com), em CSS puro. Os nomes, as partes e as variantes seguem os de lá: quem já usou reconhece.

[Ver os componentes](https://gaia-ia.github.io/gaia-design-system/componentes/) · [Como usar](https://gaia-ia.github.io/gaia-design-system/como-usar/) · [Props no Storybook](https://gaia-ia.github.io/gaia-design-system/storybook/)

## Instalar

```bash
yarn add @gaia-dev/theme @gaia-dev/ui
```

Você precisa do React 19 e de um bundler que entenda TypeScript e CSS Modules, porque o pacote traz o código-fonte. O [Vite](https://vite.dev) já vem pronto.

## Usar

Importe o tema uma vez, na entrada do app. Sem ele, os componentes ficam sem cor.

```tsx
import "@gaia-dev/theme/index.css";

import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);
```

```tsx
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from "@gaia-dev/ui";

export const App = () => (
  <Card>
    <CardHeader>
      <CardTitle>Entrar</CardTitle>
    </CardHeader>
    <CardContent>
      <Input id="email" label="E-mail" type="email" />
    </CardContent>
    <CardFooter>
      <Button>Continuar</Button>
    </CardFooter>
  </Card>
);
```

### Botão que é link

Com `asChild`, o componente passa o visual para o elemento de dentro.

```tsx
import { Button } from "@gaia-dev/ui";
import { Link } from "react-router-dom";

export const VerProjetos = () => (
  <Button asChild>
    <Link to="/projetos">Ver projetos</Link>
  </Button>
);
```

## Mudar o visual

Cores, cantos, letras e sombras vêm do [`@gaia-dev/theme`](https://www.npmjs.com/package/@gaia-dev/theme). Troque os tokens no CSS do seu app; não é preciso mexer nos componentes.

## Versões

| `@gaia-dev/ui` | `@gaia-dev/theme` |
| -------------- | ----------------- |
| 6              | 3                 |
| 5              | 2                 |

A versão 6 mudou `Tooltip`, `Sidebar` e outros componentes. Vindo da 5, leia as quebras no [CHANGELOG](https://github.com/gaia-ia/gaia-design-system/blob/main/packages/ui/CHANGELOG.md) antes de atualizar.

## Licença

MIT
