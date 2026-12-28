const n=`/* Mesmo visual do Input: borda --input, fundo transparente, foco --ring. */
.inputGroup {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  height: 36px;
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
  padding-inline-start: 8px;
}

.inputGroup:has(> [data-align="inline-end"]) > input {
  padding-inline-end: 8px;
}

.inputGroup:has(> [data-align="block-start"]),
.inputGroup:has(> [data-align="block-end"]) {
  flex-direction: column;
  align-items: stretch;
  height: auto;
}

.inputGroup:has(> [data-align="block-start"]) > input {
  padding-bottom: 12px;
}

.inputGroup:has(> [data-align="block-end"]) > input {
  padding-top: 12px;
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
  font-size: var(--text-sm);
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
  padding: 7px 12px;
}

.textarea {
  min-height: 64px;
  padding: 12px;
  resize: none;
  field-sizing: content;
}

/* -------------------- Addon -------------------- */

.addon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: auto;
  padding-block: 6px;
  color: var(--muted-foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  cursor: text;
  user-select: none;
}

.addon > svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
}

.addon > kbd {
  border-radius: var(--radius-xs);
}

.addon[data-align="inline-start"] {
  order: -1;
  padding-inline-start: 12px;
}

.addon[data-align="inline-start"]:has(> button) {
  margin-inline-start: -7px;
}

.addon[data-align="inline-start"]:has(> kbd) {
  margin-inline-start: -6px;
}

.addon[data-align="inline-end"] {
  order: 1;
  padding-inline-end: 12px;
}

.addon[data-align="inline-end"]:has(> button) {
  margin-inline-end: -7px;
}

.addon[data-align="inline-end"]:has(> kbd) {
  margin-inline-end: -6px;
}

.addon[data-align="block-start"] {
  order: -1;
  justify-content: flex-start;
  width: 100%;
  padding: 12px 12px 0;
}

.inputGroup:has(> input) > .addon[data-align="block-start"] {
  padding-top: 10px;
}

.addon[data-align="block-end"] {
  order: 1;
  justify-content: flex-start;
  width: 100%;
  padding: 0 12px 12px;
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
  gap: 8px;
  color: var(--muted-foreground);
  font-size: var(--text-sm);
}

.text svg {
  pointer-events: none;
}

.text svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
}
`;export{n as default};
