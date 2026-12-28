import { Select as SelectPrimitive } from "radix-ui";

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

/** API de campo (legado): rótulo, dica, erro e lista de `options`. */
export interface SelectFieldProps {
  label?: string;
  id: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

/** API composta do shadcn: `Select` vira o `Root` do Radix. */
export type SelectRootProps = React.ComponentProps<
  typeof SelectPrimitive.Root
> & {
  options?: never;
};

export type SelectProps = SelectFieldProps | SelectRootProps;

export type SelectTriggerProps = React.ComponentProps<
  typeof SelectPrimitive.Trigger
> & {
  size?: "sm" | "default";
};

export type SelectValueProps = React.ComponentProps<
  typeof SelectPrimitive.Value
>;

export type SelectContentProps = React.ComponentProps<
  typeof SelectPrimitive.Content
>;

export type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item>;

export type SelectGroupProps = React.ComponentProps<
  typeof SelectPrimitive.Group
>;

export type SelectLabelProps = React.ComponentProps<
  typeof SelectPrimitive.Label
>;

export type SelectSeparatorProps = React.ComponentProps<
  typeof SelectPrimitive.Separator
>;

export type SelectScrollUpButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollUpButton
>;

export type SelectScrollDownButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollDownButton
>;
