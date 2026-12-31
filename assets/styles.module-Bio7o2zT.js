const n=`.container {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  color: var(--foreground);
  /* Linha com pelo menos 24px de altura para o toque. */
  min-height: var(--control-xs);
  cursor: pointer;

  /* Visualmente oculto, mas focável e exposto à tecnologia assistiva. */
  input {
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
}

/* Caixa no padrão shadcn: borda --input, preenchida com --primary. */
.checkbox_box {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border: 1px solid var(--input);
  border-radius: var(--radius-sm);
  background-color: transparent;
  color: var(--primary-foreground);
  box-shadow: var(--shadow-xs);
  transition:
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  svg {
    display: none;
  }
}

.container:hover .checkbox_box {
  border-color: var(--input-hover);
}

.container:has(input:checked) .checkbox_box {
  border-color: var(--primary);
  background-color: var(--primary);

  svg {
    display: block;
  }
}

.container:has(input:indeterminate) .checkbox_box {
  border-color: var(--primary);
  background-color: var(--primary);

  svg {
    display: block;
  }
}

.container:has(input:focus-visible) .checkbox_box {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.container:has(input[aria-invalid="true"]) .checkbox_box {
  border-color: var(--destructive);
}

.container:has(input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}
`;export{n as default};
