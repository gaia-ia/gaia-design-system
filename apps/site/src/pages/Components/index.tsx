import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@gaia-dev/ui";
import { SearchIcon } from "lucide-react";
import { useState } from "react";

import { catalog, catalogGroups } from "../../catalog";
import { ExampleTile } from "../../components/ExampleTile";
import { search } from "../../libs/search";
import styles from "./styles.module.css";

/** Todos os componentes funcionando, com busca por nome ou uso. */
export const ComponentsPage = () => {
  const [query, setQuery] = useState("");
  const groups = catalogGroups
    .map((group) => ({ ...group, items: search(group.items, query) }))
    .filter((group) => group.items.length > 0);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div>
          <h1>Componentes</h1>
          <p>Todos funcionando. Abra um para ver e copiar o código.</p>
        </div>
        <search className={styles.search}>
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome ou uso"
              aria-label="Buscar componentes"
            />
          </InputGroup>
          <p role="status" className={styles.count}>
            {query ? `${total} de ${catalog.length}` : `${total} componentes`}
          </p>
        </search>
      </header>

      {groups.map((group) => (
        <section key={group.title} aria-labelledby={`grupo-${group.title}`}>
          <h2 id={`grupo-${group.title}`}>{group.title}</h2>
          <ul className={styles.grid}>
            {group.items.map((item) => (
              <ExampleTile key={item.slug} item={item} />
            ))}
          </ul>
        </section>
      ))}

      {total === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Nada com “{query}”</EmptyTitle>
            <EmptyDescription>
              Tente o nome em inglês ou o que ele faz, como “data”.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => setQuery("")}>
              Limpar busca
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
};
