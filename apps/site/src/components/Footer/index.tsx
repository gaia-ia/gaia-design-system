import { REPO_URL, STORYBOOK_URL } from "../../libs/links";
import styles from "./styles.module.css";

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <p>GAIA Design System. Código aberto, licença MIT.</p>
      <ul className={styles.links}>
        <li>
          <a href={STORYBOOK_URL}>Storybook</a>
        </li>
        <li>
          <a href={REPO_URL}>GitHub</a>
        </li>
        <li>
          <a href="https://www.npmjs.com/package/@gaia-dev/ui">npm</a>
        </li>
      </ul>
    </div>
  </footer>
);
