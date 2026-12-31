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
  --table-head-height: 3rem;
  --table-row-height: 4.0625rem;
}

/* Mais linhas por tela, para listas longas. */
.table[data-density="compact"] {
  --table-head-height: var(--control);
  --table-row-height: var(--control-lg);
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
  height: var(--table-head-height);
  padding: var(--space-1) var(--space-4);
  text-align: left;
  vertical-align: middle;
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
}

/* Coluna de número: alinhada à direita, algarismos da mesma largura. */
.tableHead[data-numeric],
.tableCell[data-numeric] {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.sortButton {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--control-sm);
  margin-inline: calc(var(--space-2) * -1);
  padding-inline: var(--space-2);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.sortButton:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}

.sortButton:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: calc(var(--ring-width) * -1);
}

.sortButton svg {
  width: var(--icon-sm);
  height: var(--icon-sm);
}

.tableHead[aria-sort="ascending"],
.tableHead[aria-sort="descending"] {
  color: var(--foreground-strong);
}

.tableHead [role="checkbox"] {
  padding-right: 0;
  transform: translateY(2px);
}

.tableCell {
  padding: var(--space-1) var(--space-4);
  vertical-align: middle;
  white-space: nowrap;
  height: var(--table-row-height);
}
.tableCell [role="checkbox"] {
  padding-right: 0;
  transform: translateY(2px);
}

.tableCaption {
  margin-top: var(--space-4);
  font-size: var(--text-sm);
  color: var(--muted-foreground);
}
`;export{n as default};
