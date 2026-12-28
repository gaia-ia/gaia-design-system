import type { OTPInput } from "input-otp";
import type * as React from "react";

export type InputOTPProps = React.ComponentProps<typeof OTPInput> & {
  /** Classes do contêiner que envolve os slots. */
  containerClassName?: string;
};

export type InputOTPGroupProps = React.ComponentProps<"div">;

export type InputOTPSlotProps = React.ComponentProps<"div"> & {
  /** Posição do caractere (começa em 0). */
  index: number;
};

export type InputOTPSeparatorProps = React.ComponentProps<"div">;
