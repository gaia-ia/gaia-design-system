const n=`.button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background-clip: padding-box;
  white-space: nowrap;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  outline: none;
  user-select: none;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out),
    transform var(--duration-fast) var(--ease-out),
    opacity var(--duration-normal) var(--ease-out);
}

.button svg {
  pointer-events: none;
  flex-shrink: 0;
}

.button svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
}

.button:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.button:active:not([aria-haspopup]) {
  transform: translateY(1px);
}

.button:disabled {
  pointer-events: none;
  opacity: 0.5;
}

.button[aria-invalid="true"] {
  border-color: var(--destructive);
}

/* -------------------- Variantes -------------------- */

.variantDefault {
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: var(--shadow-xs);
}

.variantDefault:hover {
  background: var(--primary-hover);
}

/* Contorno neutro: a borda é a mesma dos campos. */
.variantOutline {
  border-color: var(--input);
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-xs);
}

.variantOutline:hover,
.variantOutline[aria-expanded="true"] {
  border-color: var(--input-hover);
  background: var(--accent);
  color: var(--accent-foreground);
}

.variantSecondary {
  background: var(--secondary);
  color: var(--secondary-foreground);
}

.variantSecondary:hover,
.variantSecondary[aria-expanded="true"] {
  background: var(--secondary-hover);
}

.variantGhost {
  background: transparent;
  color: var(--foreground);
}

.variantGhost:hover,
.variantGhost[aria-expanded="true"] {
  background: var(--accent);
  color: var(--accent-foreground);
}

.variantDestructive {
  background: var(--destructive);
  color: var(--destructive-foreground);
  box-shadow: var(--shadow-xs);
}

.variantDestructive:hover {
  background: var(--destructive-hover);
}

.variantDestructive:focus-visible {
  outline-color: var(--destructive);
}

.variantLink {
  background: transparent;
  color: var(--primary);
  text-underline-offset: 4px;
}

.variantLink:hover {
  text-decoration: underline;
}

/* -------------------- Tamanhos -------------------- */

.sizeDefault {
  height: 32px;
  padding-inline: 10px;
  gap: 6px;
}

.sizeXs {
  height: 24px;
  padding-inline: 8px;
  gap: 4px;
  font-size: var(--text-xs);
}

.sizeXs svg:not([class*="size-"]) {
  width: 12px;
  height: 12px;
}

.sizeSm {
  height: 28px;
  padding-inline: 10px;
  gap: 4px;
  font-size: var(--text-sm);
}

.sizeSm svg:not([class*="size-"]) {
  width: 14px;
  height: 14px;
}

.sizeLg {
  height: 36px;
  padding-inline: 12px;
  gap: 6px;
}

.sizeIcon {
  width: 32px;
  height: 32px;
  padding: 0;
}

.sizeIconXs {
  width: 24px;
  height: 24px;
  padding: 0;
}

.sizeIconXs svg:not([class*="size-"]) {
  width: 12px;
  height: 12px;
}

.sizeIconSm {
  width: 28px;
  height: 28px;
  padding: 0;
}

.sizeIconLg {
  width: 36px;
  height: 36px;
  padding: 0;
}

/* -------------------- Padding com ícone -------------------- */

.button[data-size="default"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: 8px;
}

.button[data-size="default"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: 8px;
}

.button[data-size="xs"]:has(> [data-icon="inline-start"]),
.button[data-size="sm"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: 6px;
}

.button[data-size="xs"]:has(> [data-icon="inline-end"]),
.button[data-size="sm"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: 6px;
}

.button[data-size="lg"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: 10px;
}

.button[data-size="lg"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: 10px;
}
`;export{n as default};
