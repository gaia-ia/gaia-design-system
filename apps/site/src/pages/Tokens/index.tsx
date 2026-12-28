import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { CopyButton } from "../../components/CopyButton";
import { splitModes, type Token, tokenSections } from "../../libs/theme";
import styles from "./styles.module.css";

/** Como mostrar cada família de token que não é cor. */
const samples: [prefix: string, style: (name: string) => CSSProperties][] = [
  ["--text-", (name) => ({ fontSize: `var(${name})` })],
  ["--font-weight-", (name) => ({ fontWeight: `var(${name})` })],
  ["--font-", (name) => ({ fontFamily: `var(${name})` })],
  ["--tracking-", (name) => ({ letterSpacing: `var(${name})` })],
];

const boxes: [prefix: string, style: (name: string) => CSSProperties][] = [
  ["--radius", (name) => ({ borderRadius: `var(${name})` })],
  ["--shadow", (name) => ({ boxShadow: `var(${name})`, borderWidth: 0 })],
];

const Sample = ({ name }: { name: string }) => {
  const text = samples.find(([prefix]) => name.startsWith(prefix));
  const box = boxes.find(([prefix]) => name.startsWith(prefix));

  if (text) {
    return (
      <span className={styles.letters} style={text[1](name)}>
        Aa
      </span>
    );
  }
  return box ? <span className={styles.box} style={box[1](name)} /> : null;
};

const ColorRow = ({ token }: { token: Token }) => {
  const [light, dark] = splitModes(token.value);
  const isAlias = light === dark;

  return (
    <>
      <span className={styles.swatches}>
        <span className="light" style={{ background: token.value }} />
        <span className="dark" style={{ background: token.value }} />
      </span>
      <Name token={token} />
      <code className={styles.value}>
        {isAlias ? light : `${light} · ${dark}`}
      </code>
    </>
  );
};

const Name = ({ token }: { token: Token }) => (
  <div className={styles.name}>
    <code>{token.name}</code>
    {token.description && <p>{token.description}</p>}
  </div>
);

/** Tudo daqui sai do `index.css` do tema; não há lista para manter. */
export const TokensPage = () => {
  const { hash } = useLocation();

  // Vindo de um componente, a página abre no token clicado.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  return (
    <div className={styles.page}>
      <nav aria-label="Nesta página" className={styles.toc}>
        <ul>
          {tokenSections.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.content}>
        <header>
          <h1>Tokens</h1>
          <p>
            Todo o visual está em <code>packages/theme/index.css</code>. Esta
            página lê aquele arquivo: mude um valor lá e ela muda junto. Nas
            cores, o primeiro valor é o claro e o segundo, o escuro.
          </p>
        </header>

        {tokenSections.map(({ id, title, tokens }) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`}>
            <h2 id={`${id}-titulo`}>{title}</h2>
            <ul className={styles.list}>
              {tokens.map((token) => (
                <li
                  key={token.name}
                  id={token.name.slice(2)}
                  className={styles.row}
                >
                  {token.isColor ? (
                    <ColorRow token={token} />
                  ) : (
                    <>
                      <span className={styles.sample}>
                        <Sample name={token.name} />
                      </span>
                      <Name token={token} />
                      <code className={styles.value}>{token.value}</code>
                    </>
                  )}
                  <CopyButton
                    text={`var(${token.name})`}
                    label={`Copiar var(${token.name})`}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
