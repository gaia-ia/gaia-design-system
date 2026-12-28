import { Collapsible as CollapsiblePrimitive } from "radix-ui";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./types";

/**
 * An interactive section that expands and collapses its content.
 *
 * @component
 * @param {CollapsibleProps} props - Props of Radix `Collapsible.Root` (`open`, `defaultOpen`, `onOpenChange`, `disabled`).
 * @returns {JSX.Element} The collapsible root.
 *
 * @example
 * <Collapsible>
 *   <CollapsibleTrigger asChild>
 *     <Button variant="ghost">Ver mais</Button>
 *   </CollapsibleTrigger>
 *   <CollapsibleContent>Conteúdo extra</CollapsibleContent>
 * </Collapsible>
 */
function Collapsible(props: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

/**
 * Toggles the collapsible open and closed.
 *
 * @component
 * @param {CollapsibleTriggerProps} props - Props of Radix `Collapsible.Trigger` (supports `asChild`).
 * @returns {JSX.Element} The trigger.
 *
 * @example
 * <CollapsibleTrigger>Detalhes</CollapsibleTrigger>
 */
function CollapsibleTrigger(props: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

/**
 * Content shown when open. Height animates on open/close.
 *
 * @component
 * @param {CollapsibleContentProps} props - Props of Radix `Collapsible.Content`.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The collapsible content.
 *
 * @example
 * <CollapsibleContent>
 *   <p>Mais informações</p>
 * </CollapsibleContent>
 */
function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      className={clsx(styles.collapsibleContent, className)}
      {...props}
    />
  );
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
