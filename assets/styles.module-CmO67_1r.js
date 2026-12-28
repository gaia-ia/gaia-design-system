const n=`.text {
  margin: 0;
  padding: 0;
  font-family: var(--font-sans);
  line-height: var(--leading-normal);
  color: var(--foreground);
}

.body,
.body_medium,
.body_bold {
  font-size: var(--text-base);
}

.small_body,
.small_body_medium,
.small_body_bold,
.label,
.button,
.link {
  font-size: var(--text-sm);
}

.caption,
.caption_bold {
  font-size: var(--text-xs);
}

.body,
.small_body {
  font-weight: var(--font-weight-normal);
}

.body_medium,
.small_body_medium,
.caption,
.label,
.link {
  font-weight: var(--font-weight-medium);
}

.body_bold,
.small_body_bold,
.caption_bold,
.button {
  font-weight: var(--font-weight-bold);
}

.label {
  line-height: var(--leading-tight);
}

.link {
  color: var(--primary);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.link:hover {
  color: var(--primary-hover);
}

.link:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  border-radius: var(--radius-xs);
}

/* Tom escolhido pela prop \`tone\`; sem ela, vale a cor da variante. */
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
