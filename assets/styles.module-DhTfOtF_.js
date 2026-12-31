const n=`/* Mesmo visual do Input: borda --input, fundo transparente, foco --ring. */
.inputGroup {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  height: var(--control);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  outline: none;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.inputGroup:hover {
  border-color: var(--input-hover);
}

.inputGroup:has(> textarea) {
  height: auto;
}

/* -------------------- Layout conforme o alinhamento -------------------- */

.inputGroup:has(> [data-align="inline-start"]) > input {
  padding-inline-start: var(--space-2);
}

.inputGroup:has(> [data-align="inline-end"]) > input {
  padding-inline-end: var(--space-2);
}

.inputGroup:has(> [data-align="block-start"]),
.inputGroup:has(> [data-align="block-end"]) {
  flex-direction: column;
  align-items: stretch;
  height: auto;
}

.inputGroup:has(> [data-align="block-start"]) > input {
  padding-bottom: var(--space-3);
}

.inputGroup:has(> [data-align="block-end"]) > input {
  padding-top: var(--space-3);
}

/* -------------------- Estados -------------------- */

.inputGroup:has([data-slot="input-group-control"]:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.inputGroup:has([data-slot][aria-invalid="true"]) {
  border-color: var(--destructive);
}

.inputGroup:has([data-slot][aria-invalid="true"]:focus-visible) {
  outline-color: var(--destructive);
}

.inputGroup[data-disabled="true"],
.inputGroup:has([data-slot="input-group-control"]:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/* -------------------- Controle (input / textarea) -------------------- */

.control {
  flex: 1;
  width: 100%;
  min-width: 0;
  margin: 0;
  border: 0;
  border-radius: initial;
  outline: none;
  background-color: transparent;
  box-shadow: none;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-field);
  line-height: 20px;
}

.control::placeholder {
  color: var(--muted-foreground);
}

.control:disabled {
  cursor: not-allowed;
}

.input {
  height: 100%;
  padding: 7px var(--space-3);
}

.textarea {
  min-height: 64px;
  padding: var(--space-3);
  resize: none;
  field-sizing: content;
}

/* -------------------- Addon -------------------- */

.addon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: auto;
  padding-block: var(--space-1-5);
  color: var(--muted-foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  cursor: text;
  user-select: none;
}

.addon > svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

.addon > kbd {
  border-radius: var(--radius-xs);
}

.addon[data-align="inline-start"] {
  order: -1;
  padding-inline-start: var(--space-3);
}

.addon[data-align="inline-start"]:has(> button) {
  margin-inline-start: -7px;
}

.addon[data-align="inline-start"]:has(> kbd) {
  margin-inline-start: calc(var(--space-1-5) * -1);
}

.addon[data-align="inline-end"] {
  order: 1;
  padding-inline-end: var(--space-3);
}

.addon[data-align="inline-end"]:has(> button) {
  margin-inline-end: -7px;
}

.addon[data-align="inline-end"]:has(> kbd) {
  margin-inline-end: calc(var(--space-1-5) * -1);
}

.addon[data-align="block-start"] {
  order: -1;
  justify-content: flex-start;
  width: 100%;
  padding: var(--space-3) var(--space-3) 0;
}

.inputGroup:has(> input) > .addon[data-align="block-start"] {
  padding-top: 10px;
}

.addon[data-align="block-end"] {
  order: 1;
  justify-content: flex-start;
  width: 100%;
  padding: 0 var(--space-3) var(--space-3);
}

.inputGroup:has(> input) > .addon[data-align="block-end"] {
  padding-bottom: 10px;
}

/* -------------------- Botão e texto -------------------- */

.addon .button {
  box-shadow: none;
}

.text {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--muted-foreground);
  font-size: var(--text-sm);
}

.text svg {
  pointer-events: none;
}

.text svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}
`;export{n as default};
