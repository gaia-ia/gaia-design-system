import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { ScrollAreaProps, ScrollBarProps } from "./types";

/**
 * A scrollable container with custom scrollbars built on Radix UI ScrollArea.
 *
 * @component
 * @param className - Additional class names applied to the root element.
 * @param aria-label - Name of the scrollable area. With it (or `aria-labelledby`), the area becomes a `region`.
 * @param tabIndex - Defaults to `0`, so the keyboard can scroll it in every browser (WCAG 2.1.1). Pass `-1` when the content already has focusable items.
 * @param children - Content to be made scrollable.
 * @returns A positioned container with a styled viewport and scrollbars.
 * @example
 * <ScrollArea aria-label="Histórico" style={{ height: 288 }}>
 *   <div>Long content here...</div>
 * </ScrollArea>
 */
function ScrollArea({
  className,
  children,
  tabIndex = 0,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={clsx(styles.root, className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={styles.viewport}
        tabIndex={tabIndex}
        role={ariaLabel || ariaLabelledBy ? "region" : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

/**
 * The scrollbar track and thumb rendered inside a `ScrollArea`.
 *
 * @component
 * @param className - Additional class names applied to the scrollbar element.
 * @param orientation - Direction of the scrollbar. Defaults to `"vertical"`.
 * @returns A styled scrollbar with a draggable thumb.
 * @example
 * <ScrollBar orientation="horizontal" />
 */
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollBarProps) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={clsx(styles.scrollbar, className)}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className={styles.thumb}
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
