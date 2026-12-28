import { createElement } from "react";

import clsx from "../../utils/clsx";
import type { TextTone } from "../types";
import styles from "./styles.module.css";
import type { BodyProps } from "./types";

const toneClass: Record<TextTone, string> = {
  strong: styles.toneStrong,
  default: styles.toneDefault,
  soft: styles.toneSoft,
  muted: styles.toneMuted,
  subtle: styles.toneSubtle,
};

/**
 * Typography component that renders text with semantic HTML and consistent styling.
 *
 * It supports multiple visual variants and HTML tag options, making it suitable for general
 * text, captions, labels, links, and headings.
 *
 * @component
 * @example
 * <Body variant="small_body_bold">Bold small text</Body>
 *
 * @example
 * <Body as="label" htmlFor="email" variant="label">Email Address</Body>
 *
 * @example
 * <Body as="p" variant="caption" tone="muted">Updated 2 hours ago</Body>
 */
export const Body: React.FC<BodyProps> = ({
  children,
  className,
  as = "span",
  variant = "body",
  tone,
  ...props
}) => {
  return createElement(
    as,
    {
      className: clsx(
        styles.text,
        styles[variant],
        tone && toneClass[tone],
        className,
      ),
      ...props,
    },
    children,
  );
};
