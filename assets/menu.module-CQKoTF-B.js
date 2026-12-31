const n=`/* Visual comum de DropdownMenu, Menubar e ContextMenu: mudou aqui, mudou nos
   três. */

/* -------------------- Painel -------------------- */

.content {
  z-index: var(--z-overlay);
  width: fit-content;
  min-width: 8rem;
  max-height: var(--radix-popper-available-height);
  padding: var(--space-1);
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  color: var(--popover-foreground);
  font-family: var(--font-sans);
  box-shadow: var(--shadow-md);
  transform-origin: var(--radix-popper-transform-origin);
}

.subContent {
  box-shadow: var(--shadow-lg);
}

.content[data-state="open"] {
  animation: menuIn var(--duration-fast) var(--ease-out);
}

.content[data-state="closed"] {
  overflow: hidden;
  animation: menuOut var(--duration-fast) var(--ease-out);
}

/* -------------------- Itens -------------------- */

.item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1-5) var(--space-2);
  border-radius: var(--radius-md);
  color: inherit;
  font-size: var(--text-sm);
  line-height: var(--leading-tight);
  /* Item com asChild num <a>: sem o sublinhado de link. */
  text-decoration: none;
  outline: none;
  cursor: default;
  user-select: none;
}

.item:focus,
.subTrigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

/* Pelo teclado, o fundo sozinho é sutil demais: entra o anel de foco. */
.item:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: calc(var(--ring-width) * -1);
}

.item[data-inset],
.label[data-inset],
.indicatorItem {
  padding-left: 2rem;
}

.item[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.item svg {
  flex-shrink: 0;
  pointer-events: none;
}

.item svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

/* Ícones diretos do item em tom de apoio (o indicador fica na cor do texto). */
.item:not([data-variant="destructive"]) > svg:not([class*="text-"]) {
  color: var(--muted-foreground);
}

.item[data-variant="destructive"],
.item[data-variant="destructive"] svg {
  color: var(--destructive);
}

.item[data-variant="destructive"]:focus {
  background-color: var(--destructive-soft);
  color: var(--destructive-soft-foreground);
}

.item[data-variant="destructive"]:focus-visible {
  outline-color: var(--destructive);
}

/* Checkbox e rádio: o indicador fica à esquerda, como no shadcn. */
.indicator {
  position: absolute;
  left: var(--space-2);
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-sm);
  height: var(--icon-sm);
  pointer-events: none;
}

.indicator .radioDot.radioDot {
  width: 0.5rem;
  height: 0.5rem;
  fill: currentColor;
}

.chevron {
  margin-left: auto;
}

/* -------------------- Rótulo, separador, atalho -------------------- */

.label {
  padding: var(--space-1-5) var(--space-2);
  color: var(--foreground-strong);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.separator {
  height: 1px;
  margin: var(--space-1) calc(var(--space-1) * -1);
  background-color: var(--border);
}

.shortcut {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
}

@keyframes menuIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes menuOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}
`;export{n as default};
