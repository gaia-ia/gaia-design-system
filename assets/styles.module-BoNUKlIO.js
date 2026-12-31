const n=`.toggleGroup {
  display: flex;
  align-items: center;
  width: fit-content;
  gap: calc(var(--toggle-group-gap, 0) * 0.25rem);
  border-radius: var(--radius-md);
}

/* Itens colados com contorno: a sombra fica no grupo, não em cada item. */
.toggleGroup[data-spacing="0"][data-variant="outline"] {
  box-shadow: var(--shadow-xs);
}

/* O seletor com atributo vence o padding do tamanho do Toggle. */
.item[data-slot="toggle-group-item"] {
  position: relative;
  flex-shrink: 0;
  width: auto;
  min-width: 0;
  padding-inline: var(--space-3);
}

.item:focus,
.item:focus-visible {
  z-index: 10;
}

/* -------------------- Itens colados (spacing 0) -------------------- */

.item[data-spacing="0"] {
  border-radius: initial;
  box-shadow: none;
}

.item[data-spacing="0"]:first-child {
  border-start-start-radius: var(--radius-md);
  border-end-start-radius: var(--radius-md);
}

.item[data-spacing="0"]:last-child {
  border-start-end-radius: var(--radius-md);
  border-end-end-radius: var(--radius-md);
}

.item[data-spacing="0"][data-variant="outline"] {
  border-inline-start-width: 0;
}

.item[data-spacing="0"][data-variant="outline"]:first-child {
  border-inline-start-width: 1px;
}
`;export{n as default};
