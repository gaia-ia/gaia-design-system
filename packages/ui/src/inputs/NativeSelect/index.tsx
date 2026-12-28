import { ChevronDownIcon } from "lucide-react";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import {
  NativeSelectOptGroupProps,
  NativeSelectOptionProps,
  NativeSelectProps,
} from "./types";

/**
 * `<select>` nativo com o visual dos campos do DS. Bom para formulários
 * simples e mobile, onde o seletor do sistema é a melhor experiência.
 * Segue a API do `NativeSelect` do shadcn/ui.
 *
 * @component
 * @param {NativeSelectProps} props - Props nativas de `<select>`.
 * @param {"default" | "sm"} [props.size="default"] - Altura do campo.
 * @param {string} [props.className] - Classes adicionais no `<select>`.
 * @returns {React.ReactElement} O select.
 *
 * @example
 * <NativeSelect defaultValue="">
 *   <NativeSelectOption value="" disabled>Selecione</NativeSelectOption>
 *   <NativeSelectOption value="sp">São Paulo</NativeSelectOption>
 * </NativeSelect>
 */
function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div className={styles.wrapper} data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        data-size={size}
        className={clsx(styles.select, className)}
        {...props}
      />
      <ChevronDownIcon
        className={styles.icon}
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  );
}

/**
 * Opção de um `NativeSelect`.
 *
 * @component
 * @param {NativeSelectOptionProps} props - Props nativas de `<option>`.
 * @returns {React.ReactElement} A opção.
 *
 * @example
 * <NativeSelectOption value="rj">Rio de Janeiro</NativeSelectOption>
 */
function NativeSelectOption({ className, ...props }: NativeSelectOptionProps) {
  return (
    <option
      data-slot="native-select-option"
      className={clsx(styles.option, className)}
      {...props}
    />
  );
}

/**
 * Grupo de opções de um `NativeSelect`.
 *
 * @component
 * @param {NativeSelectOptGroupProps} props - Props nativas de `<optgroup>`.
 * @param {string} props.label - Título do grupo.
 * @returns {React.ReactElement} O grupo.
 *
 * @example
 * <NativeSelectOptGroup label="Sudeste">
 *   <NativeSelectOption value="sp">São Paulo</NativeSelectOption>
 * </NativeSelectOptGroup>
 */
function NativeSelectOptGroup({
  className,
  ...props
}: NativeSelectOptGroupProps) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={clsx(styles.option, className)}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
