import { Slot } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import { BadgeProps } from "./types";

/**
 * Etiqueta compacta para status, rótulos e metadados, no padrão shadcn.
 * Renderiza `<span>`; com `asChild`, o filho (ex.: um link) vira a raiz.
 *
 * @component
 * @param {BadgeProps} props - Props do Badge (aceita as de `<span>`).
 * @param {"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "info"} [props.variant="default"]
 * Estilo visual:
 * - `default`: cor primária (`--primary`).
 * - `secondary`: neutro (`--secondary`).
 * - `destructive`: erro, preenchido (`--destructive`).
 * - `outline`: só a borda (`--border`).
 * - `ghost` / `link`: sem fundo.
 * - `success` / `warning` / `info`: status em versão suave (`--*-soft`).
 * @param {boolean} [props.asChild=false] - Renderiza o filho no lugar do `<span>` (Radix `Slot`).
 * @param {string} [props.className] - Classes extras.
 * @returns {React.ReactElement} O badge.
 *
 * @example
 * <Badge>Novo</Badge>
 * <Badge variant="success">Ativo</Badge>
 * <Badge asChild>
 *   <a href="/notificacoes">3 notificações</a>
 * </Badge>
 */
const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "default",
  asChild = false,
  ...props
}) => {
  const Comp = asChild ? Slot.Root : "span";
  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={clsx(styles.badge, className)}
      {...props}
    />
  );
};

export { Badge };
