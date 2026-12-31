const n=`.container {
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

.input_container_wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
}

/* Campo no padrão shadcn: borda --input, fundo transparente, foco --ring. */
.input_container {
  display: flex;
  width: 100%;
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

.input_container:has(textarea:focus-visible) {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.input_container:has(textarea[aria-invalid="true"]) {
  border-color: var(--destructive);
}

.input_container:has(textarea[aria-invalid="true"]:focus-visible) {
  outline-color: var(--destructive);
}

.input_container:has(textarea:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

.input_container textarea {
  width: 100%;
  min-height: 64px;
  padding: var(--space-2) var(--space-3);
  border: none;
  outline: none;
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-field);
  line-height: var(--leading-normal);
  resize: vertical;
}

.input_container textarea::placeholder {
  color: var(--muted-foreground);
}

.input_container textarea:disabled {
  cursor: not-allowed;
}

.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}
`;export{n as default};
