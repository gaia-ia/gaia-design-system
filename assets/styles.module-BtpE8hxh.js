const n=`.alert {
  position: relative;
  display: grid;
  grid-template-columns: 0 1fr;
  align-items: start;
  row-gap: var(--space-0-5);
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}

/* Ícone opcional como primeiro filho: ganha a primeira coluna. */
.alert:has(> svg) {
  grid-template-columns: 1rem 1fr;
  column-gap: var(--space-3);
}

.alert > svg {
  width: 1rem;
  height: 1rem;
  /* Alinha o ícone com a primeira linha do título. */
  transform: translateY(2px);
  color: currentColor;
}

.alertTitle {
  grid-column-start: 2;
  min-height: 1rem;
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--tracking-tight);
}

.alertDescription {
  grid-column-start: 2;
  display: grid;
  justify-items: start;
  gap: var(--space-1);
  color: var(--foreground-soft);
  font-size: var(--text-sm);
}

.alertDescription p {
  line-height: var(--leading-normal);
}

/* -------------------- Variantes -------------------- */

.variantDefault {
  background: var(--card);
  color: var(--card-foreground);
}

.variantDefault .alertTitle {
  color: var(--foreground-strong);
}

/* Status: fundo suave, texto no par -soft-foreground. */
.variantDestructive {
  border-color: color-mix(in oklab, var(--destructive) 25%, transparent);
  background: var(--destructive-soft);
  color: var(--destructive-soft-foreground);
}

.variantSuccess {
  border-color: color-mix(in oklab, var(--success) 25%, transparent);
  background: var(--success-soft);
  color: var(--success-soft-foreground);
}

.variantWarning {
  border-color: color-mix(in oklab, var(--warning) 25%, transparent);
  background: var(--warning-soft);
  color: var(--warning-soft-foreground);
}

.variantInfo {
  border-color: color-mix(in oklab, var(--info) 25%, transparent);
  background: var(--info-soft);
  color: var(--info-soft-foreground);
}

/* Sobre fundo suave o muted-foreground perde contraste: usa a cor do alerta. */
.variantDestructive .alertDescription,
.variantSuccess .alertDescription,
.variantWarning .alertDescription,
.variantInfo .alertDescription {
  color: inherit;
}
`;export{n as default};
