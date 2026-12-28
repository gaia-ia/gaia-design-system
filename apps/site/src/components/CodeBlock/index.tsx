import { highlight, type LanguageName } from "sugar-high";

import { CopyButton } from "../CopyButton";
import styles from "./styles.module.css";

type CodeBlockProps = {
  code: string;
  /** Nome acessível do trecho, ex.: "Código do Button". */
  label: string;
  /** Nome do arquivo, mostrado em cima. */
  file?: string;
  lang?: LanguageName;
};

/** Código do site (sempre fixo, nunca texto de fora) com botão de copiar. */
export const CodeBlock = ({ code, label, file, lang }: CodeBlockProps) => (
  <figure className={styles.block}>
    {file && <figcaption className={styles.file}>{file}</figcaption>}
    <pre className={styles.pre} tabIndex={0} aria-label={label}>
      <code
        dangerouslySetInnerHTML={{
          __html: highlight(code, lang && { lang }),
        }}
      />
    </pre>
    <CopyButton text={code} label="Copiar código" className={styles.copy} />
  </figure>
);
