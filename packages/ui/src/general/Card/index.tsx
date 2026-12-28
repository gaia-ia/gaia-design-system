import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type {
  CardActionProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
} from "./types";

/**
 * Superfície que agrupa conteúdo relacionado, no padrão shadcn. Pode ser
 * usado com as partes (`CardHeader`, `CardContent`…) ou com conteúdo solto.
 *
 * @component
 * @param {CardProps} props - Props de `<div>`.
 * @param {string} [props.className] - Classes extras.
 * @returns {React.ReactElement} O card.
 *
 * @example
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Plano</CardTitle>
 *     <CardDescription>Uso deste mês</CardDescription>
 *     <CardAction><Button size="sm">Editar</Button></CardAction>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>…</CardFooter>
 * </Card>
 *
 * @example
 * <Card className="meu-card">
 *   <p>Conteúdo solto</p>
 * </Card>
 */
function Card({ className, ...props }: CardProps) {
  return (
    <div data-slot="card" className={clsx(styles.card, className)} {...props} />
  );
}

/**
 * Cabeçalho do card: título, descrição e ação opcional à direita.
 *
 * @component
 * @param {CardHeaderProps} props - Props de `<div>`.
 * @returns {React.ReactElement} O cabeçalho.
 * @example
 * <CardHeader><CardTitle>Plano</CardTitle></CardHeader>
 */
function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={clsx(styles.header, className)}
      {...props}
    />
  );
}

/**
 * Título do card.
 *
 * @component
 * @param {CardTitleProps} props - Props de `<div>`.
 * @returns {React.ReactElement} O título.
 * @example
 * <CardTitle>Plano</CardTitle>
 */
function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      data-slot="card-title"
      className={clsx(styles.title, className)}
      {...props}
    />
  );
}

/**
 * Texto de apoio abaixo do título.
 *
 * @component
 * @param {CardDescriptionProps} props - Props de `<div>`.
 * @returns {React.ReactElement} A descrição.
 * @example
 * <CardDescription>Uso deste mês</CardDescription>
 */
function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <div
      data-slot="card-description"
      className={clsx(styles.description, className)}
      {...props}
    />
  );
}

/**
 * Ação no canto superior direito do cabeçalho (botão, menu).
 *
 * @component
 * @param {CardActionProps} props - Props de `<div>`.
 * @returns {React.ReactElement} O contêiner da ação.
 * @example
 * <CardAction><Button variant="ghost" size="icon-sm">…</Button></CardAction>
 */
function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={clsx(styles.action, className)}
      {...props}
    />
  );
}

/**
 * Corpo do card.
 *
 * @component
 * @param {CardContentProps} props - Props de `<div>`.
 * @returns {React.ReactElement} O conteúdo.
 * @example
 * <CardContent>…</CardContent>
 */
function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div
      data-slot="card-content"
      className={clsx(styles.content, className)}
      {...props}
    />
  );
}

/**
 * Rodapé do card, em linha (botões, totais).
 *
 * @component
 * @param {CardFooterProps} props - Props de `<div>`.
 * @returns {React.ReactElement} O rodapé.
 * @example
 * <CardFooter><Button>Salvar</Button></CardFooter>
 */
function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={clsx(styles.footer, className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
