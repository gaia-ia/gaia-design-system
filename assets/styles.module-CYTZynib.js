const n=`.container {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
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

.error {
  margin-bottom: var(--space-1);
  color: var(--destructive);
}

.hint {
  color: var(--muted-foreground);
}

.input_container {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
  width: 100%;
}

.option input {
  /* Visualmente oculto, mas focável (Tab e setas) e exposto à tecnologia
     assistiva. */
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  opacity: 0;
}

.option label {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--control-xs);
  color: var(--foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
  cursor: pointer;
}

/* Círculo no padrão shadcn: borda --input e ponto --primary quando marcado. */
.option label::before {
  content: "";
  display: inline-block;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border: 1px solid var(--input);
  border-radius: var(--radius-full);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  transition: border-color var(--duration-fast) var(--ease-out);
}

.option label:hover::before {
  border-color: var(--input-hover);
}

.option label:has(input:checked)::before {
  border-color: var(--primary);
  background: radial-gradient(circle, var(--primary) 0 3.5px, transparent 4px);
}

.option label:has(input:focus-visible)::before {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.container[aria-invalid="true"] .option label::before,
.option label:has(input[aria-invalid="true"])::before {
  border-color: var(--destructive);
}

.option label:has(input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}
`;export{n as default};
