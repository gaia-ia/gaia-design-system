const n=`/* Layout */
.container {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.label {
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

/* Campo (seleção única), no padrão shadcn */
.input_container {
  display: flex;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.input_container:hover {
  border-color: var(--input-hover);
}

.input_container:has(.input:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.input_container.input_container_error {
  border-color: var(--destructive);
  outline-color: var(--destructive);
}

.input_container_disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* O campo de texto em si */
.input {
  flex: 1;
  min-width: 0;
  padding: 7px 12px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 20px;
  cursor: text;
}

.input::placeholder {
  color: var(--muted-foreground);
}

.input:disabled {
  cursor: not-allowed;
}

/* Ícones à direita do campo */
.input_actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 4px;
  padding-right: 12px;
}

.clear_button {
  display: flex;
  align-items: center;
  padding: 2px;
  border: none;
  border-radius: var(--radius-xs);
  background: none;
  color: var(--muted-foreground);
  line-height: 0;
  cursor: pointer;
  transition: color var(--duration-normal) var(--ease-out);
}

.clear_button:hover {
  color: var(--foreground);
}

.clear_button:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  color: var(--foreground);
}

.chevron {
  flex-shrink: 0;
  color: var(--foreground-subtle);
  transition: transform var(--duration-normal) var(--ease-out);
}

.chevron_open {
  transform: rotate(180deg);
}

/* Lista flutuante */
.popup {
  z-index: 50;
  width: var(--radix-popover-trigger-width);
  min-width: 200px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
}

.popup[data-state="open"] {
  animation: slideDownAndFade var(--duration-normal) var(--ease-out);
}

.popup[data-state="closed"] {
  animation: slideUpAndFade var(--duration-fast) var(--ease-out);
}

/* Lista de opções */
.list {
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
}

/* Grupo */
.group {
  padding: 0;
}

.group_label {
  padding: 6px 8px;
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
}

/* Opção */
.item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  color: var(--popover-foreground);
  font-size: var(--text-sm);
  outline: none;
  user-select: none;
  cursor: pointer;
}

.item:hover,
.item_active {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.item_disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.item_disabled:hover {
  background-color: transparent;
}

.check_icon {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: currentColor;
}

.check_icon_hidden {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  opacity: 0;
}

/* Separador entre grupos */
.separator {
  height: 1px;
  margin: 4px -4px;
  background-color: var(--border);
}

/* Lista vazia */
.empty {
  padding: 24px 12px;
  color: var(--muted-foreground);
  font-size: var(--text-sm);
  text-align: center;
}

/* Dica / Erro */
.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}

/* Campo com chips (seleção múltipla) */
.chips_container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 5px 10px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  cursor: text;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.chips_container:hover {
  border-color: var(--input-hover);
}

.chips_container:has(.chips_input:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.chips_container.chips_container_error {
  border-color: var(--destructive);
  outline-color: var(--destructive);
}

.chips_container_disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Chip */
.chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 2px 2px 8px;
  border-radius: var(--radius-sm);
  background-color: var(--secondary);
  color: var(--secondary-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
}

.chip_label {
  line-height: var(--leading-normal);
}

.chip_remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  border-radius: var(--radius-xs);
  background: none;
  color: currentColor;
  line-height: 0;
  opacity: 0.6;
  cursor: pointer;
  transition: opacity var(--duration-normal) var(--ease-out);
}

.chip_remove:hover {
  opacity: 1;
}

.chip_remove:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: 0;
  opacity: 1;
}

/* Busca dentro do campo com chips */
.chips_input {
  flex: 1;
  min-width: 40px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
}

.chips_input::placeholder {
  color: var(--muted-foreground);
}

.chips_input:disabled {
  cursor: not-allowed;
}

/* Animações */
@keyframes slideDownAndFade {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUpAndFade {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-2px);
  }
}
`;export{n as default};
