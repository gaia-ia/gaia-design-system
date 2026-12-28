import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from "@gaia-dev/ui";
import { Link } from "react-router-dom";

import { CodeBlock } from "../../components/CodeBlock";
import { Preview } from "../../components/Preview";
import { REPO_URL } from "../../libs/links";
import {
  AS_CHILD,
  FIRST_SCREEN,
  FORCE_MODE,
  IMPORT_THEME,
  INSTALL,
  OVERRIDE,
  OWN_CSS,
} from "../../snippets";
import styles from "./styles.module.css";

const sections = [
  { id: "instalar", title: "Instalar" },
  { id: "tema", title: "Importar o tema" },
  { id: "primeira-tela", title: "Primeira tela" },
  { id: "modos", title: "Claro e escuro" },
  { id: "visual", title: "Mudar o visual" },
  { id: "links", title: "Botão que é link" },
  { id: "v5", title: "Vindo da v5" },
];

const [install, theme, screen, modes, look, asLink, migration] = sections;

export const GuidePage = () => (
  <div className={styles.page}>
    <nav aria-label="Nesta página" className={styles.toc}>
      <ul>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>

    <article className={styles.content}>
      <header>
        <h1>Como usar</h1>
        <p>Instale, importe o tema e monte a primeira tela.</p>
      </header>

      <section id={install.id}>
        <h2>{install.title}</h2>
        <p>
          <code>@gaia-dev/theme</code> traz os tokens e{" "}
          <code>@gaia-dev/ui</code> os componentes. Você precisa do React 19 e
          de um bundler que entenda TypeScript e CSS Modules. O Vite já vem
          pronto.
        </p>
        <CodeBlock
          code={INSTALL}
          lang="shell"
          file="Terminal"
          label="Comando de instalação"
        />
      </section>

      <section id={theme.id}>
        <h2>{theme.title}</h2>
        <p>
          Uma vez, na entrada do app e antes de qualquer componente. Sem ele, os
          componentes ficam sem cor.
        </p>
        <CodeBlock
          code={IMPORT_THEME}
          file="main.tsx"
          label="Importação do tema"
        />
      </section>

      <section id={screen.id}>
        <h2>{screen.title}</h2>
        <p>
          Os nomes e as partes são os do shadcn/ui: quem já usou reconhece. Este
          código vira a tela logo abaixo.
        </p>
        <CodeBlock code={FIRST_SCREEN} file="App.tsx" label="Primeira tela" />
        <Preview>
          <Card className={styles.sample}>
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
        </Preview>
      </section>

      <section id={modes.id}>
        <h2>{modes.title}</h2>
        <p>
          A página já segue o sistema da pessoa. Para forçar um modo, use a
          classe <code>.light</code> ou <code>.dark</code>.
        </p>
        <CodeBlock
          code={FORCE_MODE}
          lang="html"
          file="index.html"
          label="Como forçar um modo"
        />
      </section>

      <section id={look.id}>
        <h2>{look.title}</h2>
        <p>
          Troque os valores depois do import. <code>--radius</code> puxa os
          outros cantos, e <code>light-dark()</code> leva o valor de cada modo.
        </p>
        <CodeBlock
          code={OVERRIDE}
          lang="css"
          file="tema.css"
          label="Troca de tokens"
        />
        <p>
          No seu próprio CSS, use os mesmos tokens. Assim ele acompanha quando o
          tema mudar. A lista completa está em <Link to="/tokens">Tokens</Link>.
        </p>
        <CodeBlock
          code={OWN_CSS}
          lang="css"
          file="styles.module.css"
          label="Tokens no seu CSS"
        />
      </section>

      <section id={asLink.id}>
        <h2>{asLink.title}</h2>
        <p>
          Com <code>asChild</code>, o componente passa o visual para o elemento
          de dentro. Serve para o link do seu roteador.
        </p>
        <CodeBlock code={AS_CHILD} label="Botão com link do roteador" />
      </section>

      <section id={migration.id}>
        <h2>{migration.title}</h2>
        <p>
          Os tokens <code>--color-*</code> saíram. Para migrar aos poucos,
          importe também <code>@gaia-dev/theme/legacy.css</code>, que recria os
          nomes antigos. A{" "}
          <a href={`${REPO_URL}/blob/main/packages/theme/MIGRATION.md`}>
            tabela de equivalência
          </a>{" "}
          mostra o nome novo de cada um.
        </p>
      </section>
    </article>
  </div>
);
