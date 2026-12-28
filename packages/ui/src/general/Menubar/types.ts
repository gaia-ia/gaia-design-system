import type { Menubar as MenubarPrimitive } from "radix-ui";
import type * as React from "react";

export type MenubarProps = React.ComponentProps<typeof MenubarPrimitive.Root>;

export type MenubarMenuProps = React.ComponentProps<
  typeof MenubarPrimitive.Menu
>;

export type MenubarGroupProps = React.ComponentProps<
  typeof MenubarPrimitive.Group
>;

export type MenubarPortalProps = React.ComponentProps<
  typeof MenubarPrimitive.Portal
>;

export type MenubarRadioGroupProps = React.ComponentProps<
  typeof MenubarPrimitive.RadioGroup
>;

export type MenubarTriggerProps = React.ComponentProps<
  typeof MenubarPrimitive.Trigger
>;

export type MenubarContentProps = React.ComponentProps<
  typeof MenubarPrimitive.Content
>;

export type MenubarItemProps = React.ComponentProps<
  typeof MenubarPrimitive.Item
> & {
  /** Recuo à esquerda, para alinhar com itens que têm indicador. */
  inset?: boolean;
  /** `destructive` para ações perigosas (excluir, sair). */
  variant?: "default" | "destructive";
};

export type MenubarCheckboxItemProps = React.ComponentProps<
  typeof MenubarPrimitive.CheckboxItem
>;

export type MenubarRadioItemProps = React.ComponentProps<
  typeof MenubarPrimitive.RadioItem
>;

export type MenubarLabelProps = React.ComponentProps<
  typeof MenubarPrimitive.Label
> & {
  inset?: boolean;
};

export type MenubarSeparatorProps = React.ComponentProps<
  typeof MenubarPrimitive.Separator
>;

export type MenubarShortcutProps = React.ComponentProps<"span">;

export type MenubarSubProps = React.ComponentProps<typeof MenubarPrimitive.Sub>;

export type MenubarSubTriggerProps = React.ComponentProps<
  typeof MenubarPrimitive.SubTrigger
> & {
  inset?: boolean;
};

export type MenubarSubContentProps = React.ComponentProps<
  typeof MenubarPrimitive.SubContent
>;
