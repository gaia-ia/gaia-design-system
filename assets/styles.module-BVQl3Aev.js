const n=`.button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--space-1-5);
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
    translate var(--duration-fast) var(--ease-out),
    opacity var(--duration-normal) var(--ease-out);
}

.button svg {
  pointer-events: none;
  flex-shrink: 0;
}

.button svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

.button:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.button:active:not([aria-haspopup]) {
  /* \`translate\`, e não \`transform\`: não apaga o transform de quem posiciona
     o botão (ex.: setas do Carousel). */
  translate: 0 1px;
}

.button:disabled {
  pointer-events: none;
  opacity: 0.5;
}

.button[aria-invalid="true"] {
  border-color: var(--destructive);
}

.button[aria-invalid="true"]:focus-visible {
  outline-color: var(--destructive);
}

/* Carregando: o texto some mas continua ocupando a largura (e sendo lido pelo
   leitor de tela); o Spinner fica no centro. */
.button[data-loading] {
  position: relative;
  -webkit-text-fill-color: transparent;
  cursor: progress;
}

.button[data-loading] > :not(.spinner) {
  opacity: 0;
}

.button > .spinner {
  position: absolute;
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
  height: var(--control);
  padding-inline: 10px;
  gap: var(--space-1-5);
}

.sizeXs {
  height: var(--control-xs);
  padding-inline: var(--space-2);
  gap: var(--space-1);
  font-size: var(--text-xs);
}

.sizeXs svg:not([class*="size-"]) {
  width: 12px;
  height: 12px;
}

.sizeSm {
  height: var(--control-sm);
  padding-inline: 10px;
  gap: var(--space-1);
  font-size: var(--text-sm);
}

.sizeSm svg:not([class*="size-"]) {
  width: var(--icon-sm);
  height: var(--icon-sm);
}

.sizeLg {
  height: var(--control-lg);
  padding-inline: var(--space-3);
  gap: var(--space-1-5);
}

.sizeIcon {
  width: var(--control);
  height: var(--control);
  padding: 0;
}

.sizeIconXs {
  width: var(--control-xs);
  height: var(--control-xs);
  padding: 0;
}

.sizeIconXs svg:not([class*="size-"]) {
  width: 12px;
  height: 12px;
}

.sizeIconSm {
  width: var(--control-sm);
  height: var(--control-sm);
  padding: 0;
}

.sizeIconLg {
  width: var(--control-lg);
  height: var(--control-lg);
  padding: 0;
}

/* -------------------- Padding com ícone -------------------- */

.button[data-size="default"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: var(--space-2);
}

.button[data-size="default"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: var(--space-2);
}

.button[data-size="xs"]:has(> [data-icon="inline-start"]),
.button[data-size="sm"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: var(--space-1-5);
}

.button[data-size="xs"]:has(> [data-icon="inline-end"]),
.button[data-size="sm"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: var(--space-1-5);
}

.button[data-size="lg"]:has(> [data-icon="inline-start"]) {
  padding-inline-start: 10px;
}

.button[data-size="lg"]:has(> [data-icon="inline-end"]) {
  padding-inline-end: 10px;
}
`;export{n as default};
