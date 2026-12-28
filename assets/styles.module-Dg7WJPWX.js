const n=`/* -------------------- Barra -------------------- */

.menubar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--background);
  box-shadow: var(--shadow-xs);
}

.trigger {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 20px;
  outline: none;
  user-select: none;
  cursor: default;
}

.trigger:focus,
.trigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

/* -------------------- Painel -------------------- */

.content {
  z-index: 50;
  min-width: 192px;
  max-height: var(--radix-menubar-content-available-height);
  overflow-x: hidden;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
  transform-origin: var(--radix-menubar-content-transform-origin);
}

.subContent {
  min-width: 128px;
  box-shadow: var(--shadow-lg);
}

.content[data-state="open"] {
  animation: contentShow var(--duration-fast) var(--ease-out);
}

.content[data-state="closed"] {
  overflow: hidden;
  animation: contentHide var(--duration-fast) var(--ease-in-out);
}

/* -------------------- Itens -------------------- */

.item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  line-height: 20px;
  outline: none;
  user-select: none;
  cursor: default;
}

.item:focus,
.subTrigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.item[data-inset] {
  padding-left: 32px;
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
  width: 16px;
  height: 16px;
}

/* Ícones diretos do item em tom de apoio (o indicador fica na cor do texto). */
.item:not([data-variant="destructive"]) > svg:not([class*="text-"]) {
  color: var(--muted-foreground);
}

.item:not([data-variant="destructive"]):focus > svg {
  color: var(--accent-foreground);
}

.item[data-variant="destructive"],
.item[data-variant="destructive"] svg {
  color: var(--destructive);
}

.item[data-variant="destructive"]:focus {
  background-color: var(--destructive-soft);
  color: var(--destructive-soft-foreground);
}

/* Checkbox e rádio: espaço à esquerda para o indicador. */
.indicatorItem {
  padding-left: 32px;
}

.indicator {
  position: absolute;
  left: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  pointer-events: none;
}

.indicator .radioDot.radioDot {
  width: 8px;
  height: 8px;
  fill: currentColor;
}

.chevron {
  margin-left: auto;
}

/* -------------------- Rótulo, separador, atalho -------------------- */

.label {
  padding: 6px 8px;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.label[data-inset] {
  padding-left: 32px;
}

.separator {
  height: 1px;
  margin: 4px -4px;
  background-color: var(--border);
}

.shortcut {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
}

/* -------------------- Animações -------------------- */

@keyframes contentShow {
  from {
    opacity: 0;
    transform: scale(0.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes contentHide {
  from {
    opacity: 1;
    transform: scale(1);
  }

  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .content[data-state] {
    animation: none;
  }
}
`;export{n as default};
