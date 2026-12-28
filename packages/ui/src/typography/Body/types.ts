import type { TextTone } from "../types";

export type BodyVariant =
  | "body"
  | "body_medium"
  | "body_bold"
  | "small_body"
  | "small_body_medium"
  | "small_body_bold"
  | "caption"
  | "caption_bold"
  | "label"
  | "button"
  | "link";

export interface BodyProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "label";
  variant?: BodyVariant;
  /**
   * Tom do texto na hierarquia de contraste do tema. O padrão é a cor da variante: `--foreground`, ou a primária em `link`.
   * `subtle` é só para detalhe decorativo, não para texto que precisa ser lido.
   */
  tone?: TextTone;
  htmlFor?: string;
}
