import type { TextTone } from "../types";

export type TitleVariant =
  | "display"
  | "headline"
  | "title"
  | "subheading-bold"
  | "subheading"
  | "subtitle"
  | "subtitle-small";

export interface TitleProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "label";
  variant?: TitleVariant;
  /**
   * Tom do texto na hierarquia de contraste do tema. O padrão é `strong`.
   * `subtle` é só para detalhe decorativo, não para texto que precisa ser lido.
   */
  tone?: TextTone;
  htmlFor?: string;
}
