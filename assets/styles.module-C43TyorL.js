const n=`/* O padding fica no card (e não em cada parte, como no shadcn) para que o
   uso antigo, com conteúdo solto dentro do Card, continue com respiro. */
.card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--card-foreground);
  box-shadow: var(--shadow-xs);
}

/* Título e descrição à esquerda; ação opcional à direita. */
.header {
  display: grid;
  grid-auto-rows: min-content;
  grid-template-rows: auto auto;
  align-items: start;
  gap: 0.375rem;
}

.header:has([data-slot="card-action"]) {
  grid-template-columns: 1fr auto;
}

.title {
  color: var(--foreground-strong);
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-tight);
}

.description {
  color: var(--foreground-soft);
  font-size: var(--text-sm);
}

.action {
  grid-column-start: 2;
  grid-row: 1 / span 2;
  align-self: start;
  justify-self: end;
}

.content {
  font-size: var(--text-sm);
}

.footer {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
`;export{n as default};
