import { createElement } from "react";

import clsx from "../../utils/clsx";
import type { TextTone } from "../types";
import styles from "./styles.module.css";
import { TitleProps } from "./types";

const toneClass: Record<TextTone, string> = {
  strong: styles.toneStrong,
  default: styles.toneDefault,
  soft: styles.toneSoft,
  muted: styles.toneMuted,
  subtle: styles.toneSubtle,
};

/**
 * Typography component for rendering styled titles or headings.
 *
 * Allows control over both semantic tag (`as`) and visual style (`variant`).
 * Designed for section headers, page titles, or smaller contextual headings.
 *
 * @component
 * @example
 * <Title as="h2" variant="subtitle">Profile</Title>
 *
 * @example
 * <Title as="h1" variant="title">Dashboard</Title>
 *
 * @example
 * <Title as="h3" variant="subtitle" tone="soft">Last 30 days</Title>
 */
export const Title: React.FC<TitleProps> = ({
  children,
  className,
  as = "span",
  variant = "title",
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

Title.displayName = "Title";
