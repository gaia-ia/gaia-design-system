import type { AlertDialog as AlertDialogPrimitive } from "radix-ui";

import type { ButtonProps } from "../../buttons/Button/types";

export type AlertDialogProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Root
>;

export type AlertDialogTriggerProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Trigger
>;

export type AlertDialogPortalProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Portal
>;

export type AlertDialogOverlayProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Overlay
>;

export type AlertDialogContentSize = "default" | "sm";

export type AlertDialogContentProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Content
> & {
  size?: AlertDialogContentSize;
};

export type AlertDialogHeaderProps = React.ComponentProps<"div">;

export type AlertDialogFooterProps = React.ComponentProps<"div">;

export type AlertDialogTitleProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Title
>;

export type AlertDialogDescriptionProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Description
>;

export type AlertDialogMediaProps = React.ComponentProps<"div">;

export type AlertDialogActionProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Action
> &
  Pick<ButtonProps, "variant" | "size">;

export type AlertDialogCancelProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Cancel
> &
  Pick<ButtonProps, "variant" | "size">;
