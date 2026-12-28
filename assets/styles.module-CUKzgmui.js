const n=`.tableContainer {
  position: relative;
  width: 100%;
  overflow-x: auto;
  border-radius: var(--radius-sm);
}

.tableContainer:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.table {
  width: 100%;
  caption-side: bottom;
  font-size: var(--text-sm);
  color: var(--foreground);
  border-collapse: collapse;
}

.tableHeader tr {
  border-bottom: 1px solid var(--border);
}

.tableBody tr:last-child {
  border: none;
}

.tableFooter {
  background-color: color-mix(in srgb, var(--muted) 50%, transparent);
  border-top: 1px solid var(--border);
  font-weight: var(--font-weight-medium);
}
.tableFooter > tr:last-child {
  border-bottom: none;
}

.tableRow {
  border-bottom: 1px solid var(--border);
  transition: background-color var(--duration-fast) var(--ease-out);
}

/* Sem zebra: a divisória sutil separa as linhas e só o hover marca a linha
   sob o mouse. */
.tableBody .tableRow:hover {
  background-color: var(--accent);
}

/* Selecionada: fundo \`--muted\` e, como a cor sozinha não basta, uma barra de
   3px em \`--primary\` na primeira célula. Vale também no hover. */
.tableRow[data-state="selected"],
.tableRow[aria-selected="true"],
.tableBody .tableRow[data-state="selected"]:hover,
.tableBody .tableRow[aria-selected="true"]:hover {
  background-color: var(--muted);
}

.tableRow[data-state="selected"] > :first-child,
.tableRow[aria-selected="true"] > :first-child {
  box-shadow: inset 3px 0 0 var(--primary);
}

.tableHead {
  color: var(--muted-foreground);
  height: 48px;
  padding: 4px 16px;
  text-align: left;
  vertical-align: middle;
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
}
.tableHead [role="checkbox"] {
  padding-right: 0;
  transform: translateY(2px);
}

.tableCell {
  padding: 4px 16px;
  vertical-align: middle;
  white-space: nowrap;
  height: 65px;
}
.tableCell [role="checkbox"] {
  padding-right: 0;
  transform: translateY(2px);
}

.tableCaption {
  margin-top: 1rem;
  font-size: var(--text-sm);
  color: var(--muted-foreground);
}
`;export{n as default};
