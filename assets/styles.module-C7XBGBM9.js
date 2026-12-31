const n=`.pagination {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-inline: auto;
}

.paginationContent {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--space-1);
}

.paginationLink {
  font-variant-numeric: tabular-nums;
}

.prevNext:disabled {
  background-color: transparent;
}

.ellipsis {
  display: flex;
  width: var(--control);
  height: var(--control);
  align-items: center;
  justify-content: center;
  color: var(--muted-foreground);
}

.ellipsisIcon {
  width: 1rem;
  height: 1rem;
}
`;export{n as default};
