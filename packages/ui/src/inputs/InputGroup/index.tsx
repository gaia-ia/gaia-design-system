import * as React from "react";

import { Button } from "../../buttons/Button";
import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupInputProps,
  InputGroupProps,
  InputGroupTextareaProps,
  InputGroupTextProps,
} from "./types";

/**
 * Campo com complementos: ícones, textos, botões ou atalhos dentro da mesma
 * borda do input. Segue a API do `InputGroup` do shadcn/ui.
 *
 * @component
 * @param {InputGroupProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O grupo do campo.
 *
 * @example
 * <InputGroup>
 *   <InputGroupInput placeholder="Buscar..." />
 *   <InputGroupAddon>
 *     <SearchIcon />
 *   </InputGroupAddon>
 * </InputGroup>
 */
function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={clsx(styles.inputGroup, className)}
      {...props}
    />
  );
}

/**
 * Complemento do `InputGroup` (ícone, texto, botão, kbd). Clicar nele leva o
 * foco para o campo, exceto quando o clique é num botão.
 *
 * @component
 * @param {InputGroupAddonProps} props - Props nativas de `<div>`.
 * @param {"inline-start" | "inline-end" | "block-start" | "block-end"} [props.align="inline-start"] - Posição do complemento.
 * @returns {React.ReactElement} O complemento.
 *
 * @example
 * <InputGroupAddon align="inline-end">
 *   <InputGroupText>.com.br</InputGroupText>
 * </InputGroupAddon>
 */
function InputGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: InputGroupAddonProps) {
  return (
    // O clique só repassa o foco ao campo; o teclado já chega nele direto.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={clsx(styles.addon, className)}
      onClick={(event) => {
        onClick?.(event);
        if ((event.target as HTMLElement).closest("button")) {
          return;
        }
        event.currentTarget.parentElement
          ?.querySelector<HTMLElement>("[data-slot='input-group-control']")
          ?.focus();
      }}
      {...props}
    />
  );
}

/**
 * Botão compacto para usar dentro de um `InputGroupAddon`. Por padrão é
 * `ghost`, tamanho `xs` e `type="button"`.
 *
 * @component
 * @param {InputGroupButtonProps} props - Props do `Button`.
 * @param {"xs" | "sm" | "icon-xs" | "icon-sm"} [props.size="xs"] - Tamanho do botão.
 * @param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="ghost"] - Estilo visual.
 * @returns {React.ReactElement} O botão.
 *
 * @example
 * <InputGroupButton size="icon-xs" aria-label="Copiar">
 *   <CopyIcon />
 * </InputGroupButton>
 */
function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      className={clsx(styles.button, className)}
      {...props}
    />
  );
}

/**
 * Texto de apoio dentro de um `InputGroupAddon` (prefixo, sufixo, unidade).
 *
 * @component
 * @param {InputGroupTextProps} props - Props nativas de `<span>`.
 * @returns {React.ReactElement} O texto.
 *
 * @example
 * <InputGroupText>R$</InputGroupText>
 */
function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <span className={clsx(styles.text, className)} {...props} />;
}

/**
 * `<input>` sem borda própria, para usar dentro de um `InputGroup`.
 *
 * @component
 * @param {InputGroupInputProps} props - Props nativas de `<input>`.
 * @returns {React.ReactElement} O campo.
 *
 * @example
 * <InputGroupInput type="email" placeholder="voce@empresa.com" />
 */
function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  return (
    <input
      data-slot="input-group-control"
      className={clsx(styles.control, styles.input, className)}
      {...props}
    />
  );
}

/**
 * `<textarea>` sem borda própria, para usar dentro de um `InputGroup`.
 *
 * @component
 * @param {InputGroupTextareaProps} props - Props nativas de `<textarea>`.
 * @returns {React.ReactElement} A área de texto.
 *
 * @example
 * <InputGroup>
 *   <InputGroupTextarea placeholder="Escreva uma mensagem" />
 *   <InputGroupAddon align="block-end">
 *     <InputGroupButton variant="default">Enviar</InputGroupButton>
 *   </InputGroupAddon>
 * </InputGroup>
 */
function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return (
    <textarea
      data-slot="input-group-control"
      className={clsx(styles.control, styles.textarea, className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
};
