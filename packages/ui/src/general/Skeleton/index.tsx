import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";

/**
 * Placeholder de carregamento com animação de pulso (padrão shadcn).
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props nativas de `<div>`.
 * @param {string} [props.className] - Classes extras (tamanho, forma).
 * @returns {React.ReactElement} Um `<div>` com `data-slot="skeleton"`.
 *
 * @example
 * <Skeleton style={{ width: 200, height: 20 }} />
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={clsx(styles.skeleton, className)}
      {...props}
    />
  );
}

export { Skeleton };
