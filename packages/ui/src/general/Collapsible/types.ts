import type { Collapsible as CollapsiblePrimitive } from "radix-ui";

export type CollapsibleProps = React.ComponentProps<
  typeof CollapsiblePrimitive.Root
>;

export type CollapsibleTriggerProps = React.ComponentProps<
  typeof CollapsiblePrimitive.Trigger
>;

export type CollapsibleContentProps = React.ComponentProps<
  typeof CollapsiblePrimitive.Content
>;
