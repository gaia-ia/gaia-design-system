import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@gaia-dev/ui";
import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <Empty style={{ minHeight: "60svh" }}>
    <EmptyHeader>
      <EmptyTitle>Página não encontrada</EmptyTitle>
      <EmptyDescription>
        O endereço mudou ou nunca existiu. Procure na lista de componentes.
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button asChild>
        <Link to="/componentes">Ver componentes</Link>
      </Button>
    </EmptyContent>
  </Empty>
);
