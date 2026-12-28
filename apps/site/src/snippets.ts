/** Trechos de código que aparecem em mais de uma página. */

export const INSTALL = "yarn add @gaia-dev/theme @gaia-dev/ui";

export const IMPORT_THEME = `import "@gaia-dev/theme/index.css";

import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);`;

export const FIRST_SCREEN = `import {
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
);`;

export const FORCE_MODE = `<!-- A página toda -->
<html class="dark">

<!-- Só um trecho -->
<section class="dark">…</section>`;

export const OVERRIDE = `@import "@gaia-dev/theme/index.css";

:root {
  --primary: light-dark(#1e4fb8, #8db0ff);
  --primary-hover: light-dark(#183f94, #a9c3ff);
  --ring: var(--primary);
  --radius: 0.75rem;
}`;

export const OWN_CSS = `.destaque {
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
}`;

export const AS_CHILD = `import { Button } from "@gaia-dev/ui";
import { Link } from "react-router-dom";

<Button asChild>
  <Link to="/projetos">Ver projetos</Link>
</Button>`;
