import * as React from "react";

import { Body } from "../../typography/Body";
import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import { TextareaProps } from "./types";

/**
 * A custom styled `<textarea>` component with label, hint, and error support.
 *
 * @component
 * @param {TextareaProps} props - The props to configure the textarea field.
 * `rows` defaults to 4; the ref is forwarded to the `<textarea>`.
 * @returns {JSX.Element} A styled textarea input component with accessibility features.
 *
 * @example
 * <Textarea
 *   id="bio"
 *   label="Biography"
 *   placeholder="Tell us about yourself..."
 *   hint="You can write up to 500 characters."
 *   required
 *   value={bio}
 *   onChange={(e) => setBio(e.target.value)}
 * />
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      id,
      error,
      hint,
      required,
      className,
      rows = 4,
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={clsx(styles.container, className)}>
        {label && (
          <Body
            as="label"
            htmlFor={id}
            className={styles.label}
            variant="label"
          >
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                *
              </span>
            )}
          </Body>
        )}
        <div className={styles.input_container_wrapper}>
          <div className={styles.input_container} data-input-container>
            <textarea
              ref={ref}
              data-slot="textarea"
              id={id}
              rows={rows}
              required={required}
              aria-invalid={ariaInvalid ?? (error ? true : undefined)}
              aria-describedby={describedBy}
              {...props}
            />
          </div>
          {hint && (
            <Body variant="caption" className={styles.hint} id={hintId}>
              {hint}
            </Body>
          )}
          {error && (
            <Body
              variant="caption"
              className={styles.error}
              id={errorId}
              role="alert"
            >
              {error}
            </Body>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
