const n=`:global([data-radix-popper-content-wrapper]) [data-combobox-popper] {
  pointer-events: auto;
}

.wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
  width: 100%;
}

.label {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
}

.required {
  margin-left: var(--space-1);
  color: var(--destructive);
}

/* Campo no padrão shadcn: borda --input, fundo transparente, foco --ring. */
.field {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: var(--control);
  padding: 5px var(--space-3);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-size: var(--text-sm);
  box-shadow: var(--shadow-xs);
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.field:hover {
  border-color: var(--input-hover);
}

.field:has(.trigger:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.field:has(.trigger[aria-invalid="true"]) {
  border-color: var(--destructive);
}

.field:has(.trigger[aria-invalid="true"]:focus-visible) {
  outline-color: var(--destructive);
}

.field:has(.trigger:disabled) {
  opacity: 0.5;
}

.trigger {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  outline: none;
  cursor: pointer;
}

.trigger:disabled {
  cursor: not-allowed;
}

/* Resumo da seleção: só para leitores de tela (compõe o nome do combobox). */
.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* Por cima do gatilho, mas o clique passa para ele; só os botões param. */
.values {
  position: relative;
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1-5);
  min-width: 0;
  padding-right: 10px;
  pointer-events: none;
}

.values button {
  pointer-events: auto;
}

.placeholder {
  color: var(--muted-foreground);
}

.chevron {
  position: relative;
  pointer-events: none;
  flex-shrink: 0;
  color: var(--foreground-subtle);
}

.badge {
  display: flex;
  align-items: center;
  max-width: 100%;
  /* O Badge corta o que passa da borda, e cortaria a área de toque do botão. */
  overflow: visible;
  border-radius: var(--radius-sm);
}

.badgeLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.badgeRemoveBtn {
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--icon);
  height: var(--icon);
  padding: 0;
  border: none;
  border-radius: var(--radius-full);
  background: none;
  color: inherit;
  cursor: pointer;
}

/* 24px de área de toque em volta do desenho de 16px. */
.badgeRemoveBtn::after {
  content: "";
  position: absolute;
  inset: calc((var(--control-xs) - var(--icon)) / -2);
}

.badgeRemoveBtn:hover {
  background: color-mix(in srgb, currentColor 20%, transparent);
}

/* Na cor do texto da etiqueta: o --ring some em cima do fundo --primary. */
.badgeRemoveBtn:focus-visible {
  outline: var(--ring-width) solid currentColor;
  outline-offset: 0;
}

.badgeToggle {
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
}

.badgeRemoveIcon {
  width: 12px;
  height: 12px;
}

.popoverContent {
  width: var(--radix-popper-anchor-width);
  padding: 0;
}

.itemLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.itemCheck {
  margin-left: auto;
}

.limit {
  color: var(--muted-foreground);
  font-size: var(--text-xs);
}

.limit:not(:empty) {
  padding: var(--space-2) var(--space-3);
  border-top: 1px solid var(--border);
}

.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}
`;export{n as default};
