const n=`.container {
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

/* Campo no padrão shadcn: borda --input, fundo transparente, foco --ring. */
.input_container {
  display: flex;
  min-width: 0;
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

.input_container:has(input:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.input_container:has(input[aria-invalid="true"]) {
  border-color: var(--destructive);
}

.input_container:has(input[aria-invalid="true"]:focus-visible) {
  outline-color: var(--destructive);
}

.input_container:has(input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

.input_container input {
  width: 100%;
  min-width: 0;
  padding: 7px 12px;
  border: none;
  outline: none;
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 20px;
}

.input_container input::placeholder {
  color: var(--muted-foreground);
}

.input_container input:disabled {
  cursor: not-allowed;
}

.input_container input::file-selector-button {
  margin-right: 8px;
  border: 0;
  background: transparent;
  color: var(--foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.input_container input[type="color"] {
  appearance: none;
  height: 40px;
  padding: 8px;
  border: none;
  border-radius: var(--radius-sm);
  background: none;
  cursor: pointer;
}

.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}
`;export{n as default};
