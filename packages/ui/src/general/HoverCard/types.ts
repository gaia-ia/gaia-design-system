import type { HoverCard as HoverCardPrimitive } from "radix-ui";

export type HoverCardProps = React.ComponentProps<
  typeof HoverCardPrimitive.Root
>;

export type HoverCardTriggerProps = React.ComponentProps<
  typeof HoverCardPrimitive.Trigger
>;

export type HoverCardContentProps = React.ComponentProps<
  typeof HoverCardPrimitive.Content
>;
