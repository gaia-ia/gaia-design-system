import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Progress,
  Switch,
} from "@gaia-dev/ui";
import { ArrowRightIcon, CircleCheckIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { catalog, catalogGroups } from "../../catalog";
import { CodeBlock } from "../../components/CodeBlock";
import { CopyButton } from "../../components/CopyButton";
import { Workbench } from "../../components/Workbench";
import { REPO_URL, STORYBOOK_URL } from "../../libs/links";
import { FIRST_SCREEN, IMPORT_THEME, INSTALL } from "../../snippets";
import styles from "./styles.module.css";

/** A mesma tela nos dois modos: a classe só troca o `color-scheme`. */
const ModeSample = ({ mode }: { mode: "light" | "dark" }) => (
  <div className={`${mode} ${styles.mode}`}>
    <div className={styles.modeInner}>
      <p className={styles.modeName}>{mode === "light" ? "Claro" : "Escuro"}</p>
      <Alert variant="success">
        <CircleCheckIcon aria-hidden />
        <AlertTitle>Alterações salvas</AlertTitle>
        <AlertDescription>Todos já veem a nova versão.</AlertDescription>
      </Alert>
      <Progress value={64} aria-label="Exemplo de progresso" />
      <div className={styles.row}>
        <Badge>Novo</Badge>
        <Badge variant="info">Em análise</Badge>
        <Badge variant="destructive">Recusado</Badge>
      </div>
      <div className={styles.row}>
        <Button>Publicar</Button>
        <Button variant="secondary">Salvar</Button>
        <Switch label="Avisar o time" defaultChecked />
      </div>
    </div>
  </div>
);

export const HomePage = () => (
  <>
    <section className={styles.hero}>
      <h1 className={styles.headline}>
        Mude um token. A interface inteira acompanha.
      </h1>
      <p className={styles.lead}>
        {catalog.length} componentes React no padrão do shadcn/ui, em CSS puro.
        Cores, cantos e letras moram em um arquivo só.
      </p>
      <div className={styles.actions}>
        <Button asChild size="lg">
          <Link to="/como-usar">
            Começar
            <ArrowRightIcon aria-hidden />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/componentes">Ver componentes</Link>
        </Button>
        <div className={styles.install}>
          <code>{INSTALL}</code>
          <CopyButton text={INSTALL} label="Copiar comando de instalação" />
        </div>
      </div>
    </section>

    <Workbench />

    <section className={styles.section} aria-labelledby="passos">
      <h2 id="passos" className={styles.title}>
        Três passos até a primeira tela
      </h2>
      <ol className={styles.steps}>
        <li>
          <h3>Instale os dois pacotes</h3>
          <p>Um traz os tokens, o outro os componentes.</p>
          <CodeBlock
            code={INSTALL}
            lang="shell"
            file="Terminal"
            label="Comando de instalação"
          />
        </li>
        <li>
          <h3>Importe o tema uma vez</h3>
          <p>Na entrada do app, antes de tudo.</p>
          <CodeBlock
            code={IMPORT_THEME}
            file="main.tsx"
            label="Importação do tema"
          />
        </li>
        <li>
          <h3>Use os componentes</h3>
          <p>Mesmos nomes e partes do shadcn/ui.</p>
          <CodeBlock code={FIRST_SCREEN} file="App.tsx" label="Primeira tela" />
        </li>
      </ol>
      <Link to="/como-usar" className={styles.more}>
        Guia completo
        <ArrowRightIcon aria-hidden size={16} />
      </Link>
    </section>

    <section className={styles.section} aria-labelledby="lista">
      <h2 id="lista" className={styles.title}>
        {catalog.length} componentes
      </h2>
      <div className={styles.groups}>
        {catalogGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ul className={styles.names}>
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link to={`/componentes/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section aria-labelledby="modos">
      <div className={styles.section}>
        <h2 id="modos" className={styles.title}>
          Claro e escuro sem código extra
        </h2>
        <p className={styles.text}>
          Cada cor guarda os dois valores. A página segue o sistema da pessoa, e
          a classe <code>.dark</code> força o modo em qualquer trecho.
        </p>
      </div>
      <div className={styles.modes}>
        <ModeSample mode="light" />
        <ModeSample mode="dark" />
      </div>
    </section>

    <section className={styles.section} aria-labelledby="continuar">
      <h2 id="continuar" className={styles.title}>
        Para ir além
      </h2>
      <ul className={styles.next}>
        <li>
          <a href={STORYBOOK_URL}>Storybook</a>
          <p>Todas as props e variações, com controles para mexer.</p>
        </li>
        <li>
          <Link to="/tokens">Tokens</Link>
          <p>O que o time de design muda: cores, letras, cantos e sombras.</p>
        </li>
        <li>
          <a href={REPO_URL}>GitHub</a>
          <p>O código, as versões e o guia de migração da v5.</p>
        </li>
      </ul>
    </section>
  </>
);
