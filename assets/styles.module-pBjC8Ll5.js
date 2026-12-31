const n=`/* -------------------- ButtonGroup -------------------- */

.group {
  display: flex;
  width: fit-content;
  align-items: stretch;
}

.group > *:focus-visible {
  position: relative;
  z-index: 1;
}

.group > input {
  flex: 1;
}

/* Grupos dentro de grupo ficam separados. */
.group:has(> [data-slot="button-group"]) {
  gap: var(--space-2);
}

.group[data-orientation="horizontal"] > *:not(:first-child) {
  border-start-start-radius: 0;
  border-end-start-radius: 0;
  border-inline-start-width: 0;
}

.group[data-orientation="horizontal"] > *:not(:last-child) {
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}

.group[data-orientation="vertical"] {
  flex-direction: column;
}

.group[data-orientation="vertical"] > *:not(:first-child) {
  border-start-start-radius: 0;
  border-start-end-radius: 0;
  border-block-start-width: 0;
}

.group[data-orientation="vertical"] > *:not(:last-child) {
  border-end-start-radius: 0;
  border-end-end-radius: 0;
}

/* O separador e grupos aninhados não perdem borda nem raio. */
.group > [data-slot="button-group-separator"],
.group > [data-slot="button-group"] {
  border-radius: 0;
}

.group > [data-slot="button-group"] {
  border-width: 0;
}

.text {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding-inline: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--muted);
  color: var(--foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-xs);
}

.text svg {
  pointer-events: none;
}

.text svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

.separator {
  position: relative;
  flex-shrink: 0;
  align-self: stretch;
  margin: 0;
  background: var(--input);
}

.separator[data-orientation="vertical"] {
  width: 1px;
  height: auto;
}

.separator[data-orientation="horizontal"] {
  height: 1px;
  width: auto;
}

/* -------------------- ButtonGroupRoot (legado) -------------------- */

/* Controle segmentado: opções neutras e a escolhida com o preenchimento
   do Button \`default\`. */
.root {
  display: flex;
  gap: var(--space-2);
}

.item {
  all: unset;
  display: flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  height: var(--control);
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  background-color: var(--secondary);
  color: var(--secondary-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.item:hover {
  background-color: var(--secondary-hover);
}

.item:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.item:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.item[data-state="checked"],
.item[data-state="checked"]:hover {
  background-color: var(--primary);
  color: var(--primary-foreground);
}
`;export{n as default};
