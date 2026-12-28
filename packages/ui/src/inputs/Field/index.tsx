import * as React from "react";

import clsx from "../../utils/clsx";
import { Label } from "../Label";
import styles from "./styles.module.css";
import {
  FieldContentProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldLegendProps,
  FieldProps,
  FieldSeparatorProps,
  FieldSetProps,
  FieldTitleProps,
} from "./types";

/**
 * Agrupa campos relacionados num `<fieldset>`.
 *
 * @component
 * @param {FieldSetProps} props - Props nativas de `<fieldset>`.
 * @returns {React.ReactElement} O conjunto de campos.
 *
 * @example
 * <FieldSet>
 *   <FieldLegend>Endereço</FieldLegend>
 *   <FieldGroup>...</FieldGroup>
 * </FieldSet>
 */
function FieldSet({ className, ...props }: FieldSetProps) {
  return (
    <fieldset
      data-slot="field-set"
      className={clsx(styles.fieldSet, className)}
      {...props}
    />
  );
}

/**
 * Título de um `FieldSet`.
 *
 * @component
 * @param {FieldLegendProps} props - Props nativas de `<legend>`.
 * @param {"legend" | "label"} [props.variant="legend"] - Tamanho de título ou de rótulo.
 * @returns {React.ReactElement} A legenda.
 *
 * @example
 * <FieldLegend variant="label">Notificações</FieldLegend>
 */
function FieldLegend({
  className,
  variant = "legend",
  ...props
}: FieldLegendProps) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={clsx(styles.legend, className)}
      {...props}
    />
  );
}

/**
 * Empilha vários `Field`. Também é o contêiner que decide quando um
 * `Field` com `orientation="responsive"` fica lado a lado.
 *
 * @component
 * @param {FieldGroupProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O grupo de campos.
 *
 * @example
 * <FieldGroup>
 *   <Field>...</Field>
 *   <Field>...</Field>
 * </FieldGroup>
 */
function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <div
      data-slot="field-group"
      className={clsx(styles.fieldGroup, className)}
      {...props}
    />
  );
}

/**
 * Campo de formulário: junta rótulo, controle, descrição e erro.
 * Use `data-invalid` para o estado de erro e `data-disabled` para desabilitado.
 *
 * @component
 * @param {FieldProps} props - Props nativas de `<div>`.
 * @param {"vertical" | "horizontal" | "responsive"} [props.orientation="vertical"] - Direção do campo.
 * @returns {React.ReactElement} O campo.
 *
 * @example
 * <Field data-invalid={!!errors.email}>
 *   <FieldLabel htmlFor="email">E-mail</FieldLabel>
 *   <input id="email" aria-invalid={!!errors.email} />
 *   <FieldError errors={[errors.email]} />
 * </Field>
 */
function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={clsx(styles.field, className)}
      {...props}
    />
  );
}

/**
 * Coluna com rótulo e descrição, ao lado de um controle (checkbox, switch)
 * num `Field` horizontal.
 *
 * @component
 * @param {FieldContentProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O conteúdo do campo.
 *
 * @example
 * <Field orientation="horizontal">
 *   <Checkbox id="termos" />
 *   <FieldContent>
 *     <FieldLabel htmlFor="termos">Aceito os termos</FieldLabel>
 *     <FieldDescription>Leia antes de continuar.</FieldDescription>
 *   </FieldContent>
 * </Field>
 */
function FieldContent({ className, ...props }: FieldContentProps) {
  return (
    <div
      data-slot="field-content"
      className={clsx(styles.content, className)}
      {...props}
    />
  );
}

/**
 * Rótulo do campo (usa o `Label` do DS). Quando envolve um `Field`, vira um cartão
 * selecionável que destaca o item marcado.
 *
 * @component
 * @param {FieldLabelProps} props - Props do `Label`.
 * @param {string} [props.htmlFor] - Id do controle associado.
 * @returns {React.ReactElement} O rótulo.
 *
 * @example
 * <FieldLabel htmlFor="nome">Nome</FieldLabel>
 */
function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <Label
      data-slot="field-label"
      className={clsx(styles.label, className)}
      {...props}
    />
  );
}

/**
 * Título do campo quando não há um controle para associar (ex.: grupo de
 * opções). Tem o mesmo visual do `FieldLabel`.
 *
 * @component
 * @param {FieldTitleProps} props - Props nativas de `<div>`.
 * @returns {React.ReactElement} O título.
 *
 * @example
 * <FieldTitle>Plano</FieldTitle>
 */
function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <div
      data-slot="field-label"
      className={clsx(styles.title, className)}
      {...props}
    />
  );
}

/**
 * Texto de apoio do campo.
 *
 * @component
 * @param {FieldDescriptionProps} props - Props nativas de `<p>`.
 * @returns {React.ReactElement} A descrição.
 *
 * @example
 * <FieldDescription>Usaremos só para avisos da conta.</FieldDescription>
 */
function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <p
      data-slot="field-description"
      className={clsx(styles.description, className)}
      {...props}
    />
  );
}

/**
 * Linha divisória entre campos, com texto opcional no meio.
 *
 * @component
 * @param {FieldSeparatorProps} props - Props nativas de `<div>`.
 * @param {React.ReactNode} [props.children] - Texto exibido no meio da linha.
 * @returns {React.ReactElement} O separador.
 *
 * @example
 * <FieldSeparator>ou continue com</FieldSeparator>
 */
function FieldSeparator({
  children,
  className,
  ...props
}: FieldSeparatorProps) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={clsx(styles.separator, className)}
      {...props}
    >
      <div className={styles.separatorLine} aria-hidden="true" />
      {children && (
        <span
          className={styles.separatorContent}
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

/**
 * Mensagem de erro do campo (`role="alert"`). Mostra `children` ou as
 * mensagens de `errors`; com mais de uma mensagem, vira uma lista.
 * Não renderiza nada quando não há erro.
 *
 * @component
 * @param {FieldErrorProps} props - Props nativas de `<div>`.
 * @param {Array<{ message?: string } | undefined>} [props.errors] - Erros a exibir.
 * @returns {React.ReactElement | null} A mensagem de erro, ou nada.
 *
 * @example
 * <FieldError errors={[formState.errors.email]} />
 */
function FieldError({
  className,
  children,
  errors,
  ...props
}: FieldErrorProps) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    if (uniqueErrors.length === 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className={styles.errorList}>
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={clsx(styles.error, className)}
      {...props}
    >
      {content}
    </div>
  );
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
};
