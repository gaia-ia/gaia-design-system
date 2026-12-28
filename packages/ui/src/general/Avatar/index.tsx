import { Avatar as AvatarPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";

/**
 * Foto de perfil redonda com fallback (Radix Avatar), no padrão shadcn.
 *
 * @component
 * @param {object} props - Props do Radix `Avatar.Root`.
 * @param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho: 24, 32 ou 40px.
 * @returns {React.ReactElement} O avatar.
 *
 * @example
 * <Avatar>
 *   <AvatarImage src="/foto.png" alt="Ana" />
 *   <AvatarFallback>AN</AvatarFallback>
 * </Avatar>
 */
function Avatar({
  size = "default",
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg";
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={clsx(styles.avatar, className)}
      {...props}
    />
  );
}

/**
 * Imagem do avatar; some enquanto não carrega.
 *
 * @component
 * @param {React.ComponentProps<typeof AvatarPrimitive.Image>} props - Props do Radix `Avatar.Image`.
 * @returns {React.ReactElement} A imagem.
 * @example
 * <AvatarImage src="/foto.png" alt="Ana" />
 */
function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={clsx(styles.image, className)}
      {...props}
    />
  );
}

/**
 * Iniciais ou ícone mostrados quando a imagem falta.
 *
 * @component
 * @param {React.ComponentProps<typeof AvatarPrimitive.Fallback>} props - Props do Radix `Avatar.Fallback`.
 * @returns {React.ReactElement} O fallback.
 * @example
 * <AvatarFallback>AN</AvatarFallback>
 */
function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={clsx(styles.fallback, className)}
      {...props}
    />
  );
}

/**
 * Indicador no canto inferior direito do avatar (status, ícone).
 *
 * @component
 * @param {React.ComponentProps<"span">} props - Props de `span`.
 * @returns {React.ReactElement} O badge.
 * @example
 * <AvatarBadge />
 */
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={clsx(styles.badge, className)}
      {...props}
    />
  );
}

/**
 * Agrupa avatares sobrepostos.
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `div`.
 * @returns {React.ReactElement} O grupo.
 * @example
 * <AvatarGroup>
 *   <Avatar>…</Avatar>
 *   <AvatarGroupCount>+3</AvatarGroupCount>
 * </AvatarGroup>
 */
function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={clsx(styles.group, className)}
      {...props}
    />
  );
}

/**
 * Contador de avatares restantes no fim do grupo.
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `div`.
 * @returns {React.ReactElement} O contador.
 * @example
 * <AvatarGroupCount>+3</AvatarGroupCount>
 */
function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={clsx(styles.groupCount, className)}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
};
