const n=`/* -------------------- SelectTrigger (API composta) -------------------- */

.trigger {
  display: flex;
  width: fit-content;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: var(--leading-tight);
  white-space: nowrap;
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.trigger[data-size="default"] {
  height: 36px;
}

.trigger[data-size="sm"] {
  height: 32px;
}

.trigger:hover {
  border-color: var(--input-hover);
}

.trigger:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger[aria-invalid="true"] {
  border-color: var(--destructive);
}

.trigger[aria-invalid="true"]:focus-visible {
  outline-color: var(--destructive);
}

.trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.trigger[data-placeholder] {
  color: var(--muted-foreground);
}

/* Valor em uma linha, com ícone alinhado. */
.trigger > [data-slot="select-value"] {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trigger svg {
  flex-shrink: 0;
  pointer-events: none;
}

.trigger svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
}

.triggerIcon {
  color: var(--foreground-subtle);
}

/* -------------------- SelectContent -------------------- */

.content {
  position: relative;
  z-index: 50;
  min-width: 8rem;
  max-height: var(--radix-select-content-available-height);
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
  transform-origin: var(--radix-select-content-transform-origin);
}

.content[data-state="open"] {
  animation: selectIn var(--duration-normal) var(--ease-out);
}

.content[data-state="closed"] {
  animation: selectOut var(--duration-fast) var(--ease-out);
}

.content[data-side="bottom"] {
  translate: 0 4px;
}

.content[data-side="top"] {
  translate: 0 -4px;
}

.content[data-side="left"] {
  translate: -4px 0;
}

.content[data-side="right"] {
  translate: 4px 0;
}

.viewport {
  padding: 4px;
}

/* No modo popper a lista tem pelo menos a largura do gatilho. */
.content[data-side] .viewport {
  width: 100%;
  min-width: var(--radix-select-trigger-width);
  scroll-margin-block: 4px;
}

.label {
  padding: 6px 8px;
  color: var(--muted-foreground);
  font-size: var(--text-xs);
}

.item {
  position: relative;
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  padding: 6px 32px 6px 8px;
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  outline: none;
  user-select: none;
  cursor: default;
}

.item[data-highlighted] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.item[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}

.item svg {
  flex-shrink: 0;
  pointer-events: none;
}

.item svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
}

.itemIndicator {
  position: absolute;
  right: 8px;
  display: flex;
  width: 14px;
  height: 14px;
  align-items: center;
  justify-content: center;
}

.separator {
  height: 1px;
  margin: 4px -4px;
  background-color: var(--border);
  pointer-events: none;
}

.scrollButton {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-block: 4px;
  cursor: default;
}

.scrollButton svg {
  width: 16px;
  height: 16px;
}

@keyframes selectIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes selectOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

/* -------------------- Campo (API legado) -------------------- */

.container {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.fieldLabel {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
}

.required {
  margin-left: 4px;
  color: var(--destructive);
}

.input_container_wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

/* Mesmo visual do SelectTrigger, mas na caixa externa: a Sidebar estiliza
   \`[data-input-container]\`. */
.input_container {
  display: flex;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.input_container:has(.select_trigger:hover) {
  border-color: var(--input-hover);
}

.input_container:has(.select_trigger:focus-visible),
.input_container:has(.select_trigger[data-state="open"]) {
  border-color: var(--ring);
}

.input_container:has(.select_trigger:focus-visible) {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.input_container:has(.select_trigger[aria-invalid="true"]) {
  border-color: var(--destructive);
}

.input_container:has(.select_trigger[aria-invalid="true"]:focus-visible) {
  outline-color: var(--destructive);
}

.input_container:has(.select_trigger[data-disabled]) {
  opacity: 0.5;
  cursor: not-allowed;
}

.select_trigger {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border: none;
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 20px;
  cursor: pointer;
  outline: none;
}

.select_trigger[data-disabled] {
  cursor: not-allowed;
}

.select_trigger[data-placeholder] {
  color: var(--muted-foreground);
}

.arrow {
  display: flex;
  width: 16px;
  height: 16px;
  color: var(--foreground-subtle);
  transition: transform var(--duration-normal) var(--ease-out);
}

.select_trigger[data-state="open"] .arrow {
  transform: rotate(180deg);
}

.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}
`;export{n as default};
