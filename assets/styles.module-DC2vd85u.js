const n=`.list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1-5);
  font-size: var(--text-sm);
  overflow-wrap: break-word;
  color: var(--muted-foreground);
}

@media (min-width: 640px) {
  .list {
    gap: 0.625rem;
  }
}

.item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1-5);
}

/* \`:where\`: com \`asChild\`, a cor e a forma do filho (ex.: Button) vencem. */
:where(.link) {
  /* 24px de altura para o toque, sem empurrar as linhas. */
  padding-block: 2px;
  border-radius: var(--radius-xs);
  color: inherit;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-out);
}

:where(.link:hover) {
  color: var(--foreground-strong);
}

.link:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.page {
  font-weight: var(--font-weight-normal);
  color: var(--foreground-strong);
}

.separator {
  color: var(--foreground-subtle);
  display: flex;
  align-items: center;
}

.separator > svg {
  width: 0.875rem;
  height: 0.875rem;
}

.ellipsis {
  display: flex;
  width: 2.25rem;
  height: 2.25rem;
  align-items: center;
  justify-content: center;
}

.ellipsisIcon {
  width: 1rem;
  height: 1rem;
}

.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
`;export{n as default};
