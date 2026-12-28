const r="yarn add @gaia-dev/theme @gaia-dev/ui",a=`import "@gaia-dev/theme/index.css";

import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);`,t=`import {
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
);`,o=`<!-- A página toda -->
<html class="dark">

<!-- Só um trecho -->
<section class="dark">…</section>`,e=`@import "@gaia-dev/theme/index.css";

:root {
  --primary: light-dark(#1e4fb8, #8db0ff);
  --primary-hover: light-dark(#183f94, #a9c3ff);
  --ring: var(--primary);
  --radius: 0.75rem;
}`,d=`.destaque {
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
}`,i=`import { Button } from "@gaia-dev/ui";
import { Link } from "react-router-dom";

<Button asChild>
  <Link to="/projetos">Ver projetos</Link>
</Button>`;export{i as A,t as F,r as I,e as O,a,o as b,d as c};
