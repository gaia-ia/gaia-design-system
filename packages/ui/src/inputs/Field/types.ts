import type * as React from "react";

import type { LabelProps } from "../Label/types";

export type FieldOrientation = "vertical" | "horizontal" | "responsive";

export type FieldProps = React.ComponentProps<"div"> & {
  /**
   * Direção do campo. `responsive` empilha no estreito e fica lado a lado
   * quando o `FieldGroup` tem pelo menos 28rem.
   */
  orientation?: FieldOrientation;
};

export type FieldSetProps = React.ComponentProps<"fieldset">;

export type FieldLegendProps = React.ComponentProps<"legend"> & {
  /** `legend` é o título do conjunto; `label` tem o tamanho de um rótulo. */
  variant?: "legend" | "label";
};

export type FieldGroupProps = React.ComponentProps<"div">;

export type FieldContentProps = React.ComponentProps<"div">;

export type FieldLabelProps = LabelProps;

export type FieldTitleProps = React.ComponentProps<"div">;

export type FieldDescriptionProps = React.ComponentProps<"p">;

export type FieldSeparatorProps = React.ComponentProps<"div"> & {
  children?: React.ReactNode;
};

export type FieldErrorProps = React.ComponentProps<"div"> & {
  /** Erros (ex.: do react-hook-form). Mensagens repetidas aparecem uma vez. */
  errors?: Array<{ message?: string } | undefined>;
};
