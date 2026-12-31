const n=`.empty {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-6);
  width: 100%;
  min-width: 0;
  padding: var(--space-6);
  border: 1px dashed var(--border);
  border-radius: var(--radius-lg);
  font-family: var(--font-sans);
  text-align: center;
  text-wrap: balance;
}

@media (min-width: 768px) {
  .empty {
    padding: 3rem;
  }
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  max-width: 24rem;
}

.media {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-2);
}

.media svg {
  pointer-events: none;
  flex-shrink: 0;
}

.media[data-variant="icon"] {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-lg);
  background: var(--muted);
  color: var(--foreground);
}

.media[data-variant="icon"] svg:not([class*="size-"]) {
  width: 1.5rem;
  height: 1.5rem;
}

.title {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground-strong);
}

.description {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--foreground-soft);
}

.description a {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.description a:hover {
  color: var(--primary);
}

.description a:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  border-radius: var(--radius-xs);
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  width: 100%;
  max-width: 24rem;
  min-width: 0;
  font-size: var(--text-sm);
  text-wrap: balance;
}
`;export{n as default};
