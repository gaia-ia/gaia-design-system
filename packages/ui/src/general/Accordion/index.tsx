import { ChevronDownIcon } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";

/**
 * Lista de seções que expandem e recolhem (Radix Accordion), no padrão shadcn.
 *
 * @component
 * @param {React.ComponentProps<typeof AccordionPrimitive.Root>} props - Props do Radix `Accordion.Root` (`type`, `collapsible`, `value`…).
 * @returns {React.ReactElement} O accordion.
 *
 * @example
 * <Accordion type="single" collapsible>
 *   <AccordionItem value="a">
 *     <AccordionTrigger>Pergunta</AccordionTrigger>
 *     <AccordionContent>Resposta</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 */
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={clsx(styles.root, className)}
      {...props}
    />
  );
}

/**
 * Uma seção do accordion.
 *
 * @component
 * @param {React.ComponentProps<typeof AccordionPrimitive.Item>} props - Props do Radix `Accordion.Item` (`value` obrigatório).
 * @returns {React.ReactElement} O item.
 * @example
 * <AccordionItem value="a">…</AccordionItem>
 */
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={clsx(styles.item, className)}
      {...props}
    />
  );
}

/**
 * Botão que abre e fecha a seção, com chevron.
 *
 * @component
 * @param {React.ComponentProps<typeof AccordionPrimitive.Trigger>} props - Props do Radix `Accordion.Trigger`.
 * @returns {React.ReactElement} O cabeçalho com o botão.
 * @example
 * <AccordionTrigger>Pergunta</AccordionTrigger>
 */
function AccordionTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className={styles.header}>
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={clsx(styles.trigger, className)}
        {...props}
      >
        {children}
        <ChevronDownIcon className={styles.chevron} aria-hidden />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

/**
 * Conteúdo da seção, animado ao abrir e fechar.
 *
 * @component
 * @param {React.ComponentProps<typeof AccordionPrimitive.Content>} props - Props do Radix `Accordion.Content`.
 * @returns {React.ReactElement} O conteúdo.
 * @example
 * <AccordionContent>Resposta</AccordionContent>
 */
function AccordionContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={clsx(styles.content, className)}
      {...props}
    >
      <div className={styles.contentInner}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
