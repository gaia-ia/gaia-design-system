const n=`.text {
  margin: 0;
  padding: 0;
  font-family: var(--font-heading);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground-strong);
}

.display {
  font-size: var(--text-5xl);
}

.headline {
  font-size: var(--text-4xl);
}

.title {
  font-size: var(--text-2xl);
}

.subheading-bold,
.subheading {
  font-size: var(--text-xl);
}

.subtitle {
  font-size: var(--text-base);
}

.subtitle-small {
  font-size: var(--text-sm);
}

.display,
.headline,
.subheading-bold,
.subtitle,
.subtitle-small {
  font-weight: var(--font-weight-bold);
}

/* Título de página em semibold, como no shadcn. */
.title {
  font-weight: var(--font-weight-semibold);
}

.subheading {
  font-weight: var(--font-weight-medium);
}

/* Títulos pequenos não precisam de tracking negativo. */
.subtitle,
.subtitle-small {
  letter-spacing: normal;
}

/* Tom escolhido pela prop \`tone\`; sem ela, vale a cor do título. */
.toneStrong {
  color: var(--foreground-strong);
}

.toneDefault {
  color: var(--foreground);
}

.toneSoft {
  color: var(--foreground-soft);
}

.toneMuted {
  color: var(--muted-foreground);
}

.toneSubtle {
  color: var(--foreground-subtle);
}
`;export{n as default};
