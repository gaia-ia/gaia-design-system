import { RadioGroup as RadioGroupPrimitive, Separator } from "radix-ui";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export type ButtonGroupProps = React.ComponentProps<"div"> & {
  orientation?: ButtonGroupOrientation;
};

export type ButtonGroupTextProps = React.ComponentProps<"div"> & {
  asChild?: boolean;
};

export type ButtonGroupSeparatorProps = React.ComponentProps<
  typeof Separator.Root
>;

/** @deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`. */
export type ButtonGroupRootProps = React.ComponentProps<
  typeof RadioGroupPrimitive.Root
>;

/** @deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`. */
export type ButtonGroupItemProps = React.ComponentProps<
  typeof RadioGroupPrimitive.Item
>;
