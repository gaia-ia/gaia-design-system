const n=`.separator {
  flex-shrink: 0;
  background: var(--border);
}

.separator[data-orientation="horizontal"] {
  width: 100%;
  height: 1px;
}

.separator[data-orientation="vertical"] {
  width: 1px;
  height: 100%;
  /* Num pai flex sem altura definida, 100% não resolve: estica no eixo
     cruzado e garante um mínimo visível. */
  align-self: stretch;
  min-height: 1rem;
}
`;export{n as default};
