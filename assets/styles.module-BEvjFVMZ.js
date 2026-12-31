const n=`.root {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  width: 100%;
}

.root[data-disabled] {
  opacity: 0.5;
}

.hiddenInput,
/* Regiões aria-live: só para leitores de tela. */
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

/* Área de soltar: borda tracejada --input, foco --ring. */
.dropzone {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  border: 1px dashed var(--input);
  border-radius: var(--radius-lg);
  background-color: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.dropzone:hover {
  border-color: var(--input-hover);
  background-color: var(--accent);
}

.dropzone:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.dropzone[data-dragging] {
  border-style: solid;
  border-color: var(--primary);
  background-color: var(--primary-soft);
}

.dropzone[data-invalid] {
  border-color: var(--destructive);
}

.dropzone[data-disabled] {
  cursor: not-allowed;
  pointer-events: none;
}

.dropzoneContent {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  text-align: center;
}

.dropzoneIcon {
  width: 28px;
  height: 28px;
  color: var(--muted-foreground);
}

.dropzoneTitle {
  color: var(--foreground);
}

/* Botão de escolher arquivo: como o Button \`outline\`. */
.trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--control);
  padding-inline: var(--space-3);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: var(--card);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.trigger:hover:not(:disabled) {
  border-color: var(--input-hover);
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger:disabled,
.trigger[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
}

.list[data-orientation="horizontal"] {
  flex-direction: row;
  flex-wrap: wrap;
}

.item {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--card);
  color: var(--card-foreground);
}

.item[data-status="error"] {
  border-color: var(--destructive);
}

.itemPreview {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background-color: var(--muted);
}

.itemPreviewImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.itemPreviewIcon {
  width: 20px;
  height: 20px;
  color: var(--muted-foreground);
}

.itemMetadata {
  display: flex;
  flex-direction: column;
  gap: var(--space-0-5);
  min-width: 0;
}

.itemName {
  overflow: hidden;
  color: var(--foreground);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.itemSize {
  color: var(--muted-foreground);
}

.itemError {
  color: var(--destructive);
}

.rejection {
  color: var(--destructive);
}

.itemProgress {
  grid-column: 1 / -1;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background-color: var(--muted);
}

.itemProgressFill {
  height: 100%;
  background-color: var(--primary);
  transition: width var(--duration-slow) var(--ease-out);
}

.itemProgress[data-state="success"] .itemProgressFill {
  background-color: var(--success);
}

/* Remover arquivo: como o Button \`ghost\` tamanho \`icon-sm\`. */
.itemDelete {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--control-sm);
  height: var(--control-sm);
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  outline: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.itemDelete:hover:not(:disabled) {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.itemDelete:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.itemDelete:disabled,
.itemDelete[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

.itemDeleteIcon {
  width: 16px;
  height: 16px;
}

/* Limpar tudo: como o Button \`ghost\`. */
.clear {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  justify-content: center;
  height: var(--control);
  padding-inline: 10px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--muted-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  outline: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.clear:hover:not(:disabled) {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.clear:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.clear:disabled,
.clear[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}
`;export{n as default};
