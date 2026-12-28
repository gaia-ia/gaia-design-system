import type { ReactNode } from "react";

import styles from "./styles.module.css";

/** Área onde o exemplo roda. */
export const Preview = ({ children }: { children: ReactNode }) => (
  <div className={styles.preview}>{children}</div>
);
