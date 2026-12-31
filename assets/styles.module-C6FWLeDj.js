const n=`/* Legado: mesmos visuais das variantes do Button. */
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.button span {
  color: inherit;
}

.button:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* primary = Button default */

.button.primary {
  background-color: var(--primary);
  color: var(--primary-foreground);
}

.button.primary:hover {
  background-color: var(--primary-hover);
}

/* secondary */

.button.secondary {
  background-color: var(--secondary);
  color: var(--secondary-foreground);
}

.button.secondary:hover {
  background-color: var(--secondary-hover);
}

/* outlined = Button outline */

.button.outlined {
  border-color: var(--input);
  background-color: var(--card);
  color: var(--foreground);
}

.button.outlined:hover {
  border-color: var(--input-hover);
  background-color: var(--accent);
  color: var(--accent-foreground);
}

/* text = Button link */

.button.text {
  background-color: transparent;
  color: var(--foreground);
}

.button.text:hover span {
  text-decoration: underline;
}

/* icon = Button ghost, só com ícone */

.button.icon {
  width: fit-content;
  padding-left: 0;
  padding-right: 0;
  background-color: transparent;
  color: var(--foreground);
}

.button.icon:hover {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

/* Esconde o texto, mas mantém como nome acessível. */
.button.icon span {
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

/* tamanhos */

.button.extra_large,
.button.large {
  padding: var(--space-2) var(--space-4);
  gap: var(--space-3);
}

.button.extra_large svg {
  width: 24px;
  height: 24px;
}

.button.large svg {
  width: 20px;
  height: 20px;
}

.button.small {
  padding: var(--space-1-5) var(--space-4);
  gap: 10px;
}

.button.small svg {
  width: 18px;
  height: 18px;
}
`;export{n as default};
