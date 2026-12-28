import { Link } from "react-router-dom";

import type { Token } from "../../libs/theme";
import styles from "./styles.module.css";

/** Os tokens de um componente, cada um com link para a página de tokens. */
export const TokenList = ({ tokens }: { tokens: Token[] }) => (
  <ul className={styles.list}>
    {tokens.map(({ name, value, isColor }) => (
      <li key={name}>
        <Link to={`/tokens#${name.slice(2)}`} className={styles.token}>
          {isColor && (
            <span className={styles.swatch} style={{ background: value }} />
          )}
          {name}
        </Link>
      </li>
    ))}
  </ul>
);
