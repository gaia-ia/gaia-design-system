const n=`.root {
  position: relative;
}

/* Área rolável. */
.viewport {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  outline: none;
  transition:
    color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out);
}

.viewport:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* Trilho da barra de rolagem. */
.scrollbar {
  display: flex;
  touch-action: none;
  padding: 1px;
  user-select: none;
  transition: background-color var(--duration-normal) var(--ease-out);
}

.scrollbar[data-orientation="horizontal"] {
  height: 10px;
  flex-direction: column;
  border-top: 1px solid transparent;
}

.scrollbar[data-orientation="vertical"] {
  height: 100%;
  width: 10px;
  border-left: 1px solid transparent;
}

/* Polegar arrastável. */
.thumb {
  position: relative;
  flex: 1 1 0%;
  border-radius: var(--radius-full);
  background-color: var(--border);
}
`;export{n as default};
