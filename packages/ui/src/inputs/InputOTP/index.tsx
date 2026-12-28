import {
  OTPInput,
  OTPInputContext,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp";
import { MinusIcon } from "lucide-react";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import {
  InputOTPGroupProps,
  InputOTPProps,
  InputOTPSeparatorProps,
  InputOTPSlotProps,
} from "./types";

/**
 * Campo de código de uso único (OTP), baseado no pacote `input-otp`.
 * Segue a API do `InputOTP` do shadcn/ui. Para erro, passe `aria-invalid`.
 *
 * @component
 * @param {InputOTPProps} props - Props do `OTPInput`.
 * @param {number} props.maxLength - Quantidade de caracteres.
 * @param {string} [props.pattern] - Regex aceito (ex.: `REGEXP_ONLY_DIGITS`).
 * @param {string} [props.containerClassName] - Classes do contêiner dos slots.
 * @param {string} [props.className] - Classes do `<input>` invisível.
 * @returns {React.ReactElement} O campo de código.
 *
 * @example
 * <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
 *   <InputOTPGroup>
 *     <InputOTPSlot index={0} />
 *     <InputOTPSlot index={1} />
 *     <InputOTPSlot index={2} />
 *   </InputOTPGroup>
 *   <InputOTPSeparator />
 *   <InputOTPGroup>
 *     <InputOTPSlot index={3} />
 *     <InputOTPSlot index={4} />
 *     <InputOTPSlot index={5} />
 *   </InputOTPGroup>
 * </InputOTP>
 */
function InputOTP({ className, containerClassName, ...props }: InputOTPProps) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={clsx(styles.container, containerClassName)}
      className={clsx(styles.input, className)}
      {...props}
    />
  );
}

/**
 * Agrupa slots colados (bordas compartilhadas, pontas arredondadas).
 *
 * @component
 * @param {InputOTPGroupProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O grupo de slots.
 *
 * @example
 * <InputOTPGroup>
 *   <InputOTPSlot index={0} />
 *   <InputOTPSlot index={1} />
 * </InputOTPGroup>
 */
function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
  return (
    <div
      data-slot="input-otp-group"
      className={clsx(styles.group, className)}
      {...props}
    />
  );
}

/**
 * Uma casa do código. Mostra o caractere digitado e o cursor quando ativa.
 *
 * @component
 * @param {InputOTPSlotProps} props - Props nativas de `<div>`.
 * @param {number} props.index - Posição do caractere (começa em 0).
 * @returns {React.ReactElement} O slot.
 *
 * @example
 * <InputOTPSlot index={0} />
 */
function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={clsx(styles.slot, className)}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className={styles.caretWrapper}>
          <div className={styles.caret} />
        </div>
      )}
    </div>
  );
}

/**
 * Separador visual entre grupos de slots.
 *
 * @component
 * @param {InputOTPSeparatorProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O separador.
 *
 * @example
 * <InputOTPSeparator />
 */
function InputOTPSeparator({ className, ...props }: InputOTPSeparatorProps) {
  return (
    <div
      data-slot="input-otp-separator"
      role="separator"
      className={clsx(styles.separator, className)}
      {...props}
    >
      <MinusIcon />
    </div>
  );
}

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
};
