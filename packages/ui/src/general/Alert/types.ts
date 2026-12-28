export type AlertVariant =
  | "default"
  | "destructive"
  | "success"
  | "warning"
  | "info";

export interface AlertProps extends React.ComponentProps<"div"> {
  variant?: AlertVariant;
}

export type AlertTitleProps = React.ComponentProps<"div">;

export type AlertDescriptionProps = React.ComponentProps<"div">;
