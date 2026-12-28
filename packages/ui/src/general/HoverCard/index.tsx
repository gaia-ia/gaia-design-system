import { HoverCard as HoverCardPrimitive } from "radix-ui";

import clsx from "../../utils/clsx";
import { usePortalContainer } from "../../utils/portalContainer";
import styles from "./styles.module.css";
import type {
  HoverCardContentProps,
  HoverCardProps,
  HoverCardTriggerProps,
} from "./types";

/**
 * Preview card that opens when a pointer hovers the trigger (or it gets
 * keyboard focus). For sighted pointer users; do not put essential content in it.
 *
 * @component
 * @param {HoverCardProps} props - Props of Radix `HoverCard.Root` (`open`, `onOpenChange`, `openDelay`, `closeDelay`).
 * @returns {JSX.Element} The hover card root.
 *
 * @example
 * <HoverCard>
 *   <HoverCardTrigger asChild>
 *     <a href="/perfil">@acme</a>
 *   </HoverCardTrigger>
 *   <HoverCardContent>Perfil resumido</HoverCardContent>
 * </HoverCard>
 */
function HoverCard(props: HoverCardProps) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />;
}

/**
 * Element that opens the hover card on hover or focus.
 *
 * @component
 * @param {HoverCardTriggerProps} props - Props of Radix `HoverCard.Trigger` (supports `asChild`).
 * @returns {JSX.Element} The trigger.
 *
 * @example
 * <HoverCardTrigger asChild>
 *   <Button variant="link">@acme</Button>
 * </HoverCardTrigger>
 */
function HoverCardTrigger(props: HoverCardTriggerProps) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  );
}

/**
 * Floating card content, rendered in a portal.
 *
 * @component
 * @param {HoverCardContentProps} props - Props of Radix `HoverCard.Content`.
 * @param {"start" | "center" | "end"} [props.align="center"] - Alignment against the trigger.
 * @param {number} [props.sideOffset=4] - Distance from the trigger, in px.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The card content.
 *
 * @example
 * <HoverCardContent side="right" align="start">...</HoverCardContent>
 */
function HoverCardContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: HoverCardContentProps) {
  const container = usePortalContainer();
  return (
    <HoverCardPrimitive.Portal
      data-slot="hover-card-portal"
      container={container ?? undefined}
    >
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={clsx(styles.hoverCardContent, className)}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  );
}

export { HoverCard, HoverCardContent, HoverCardTrigger };
