const n=`/* Sem overflow: hidden para o AvatarBadge poder ficar no canto; a imagem e
   o fallback é que são recortados em círculo. */
.avatar {
  position: relative;
  display: flex;
  flex-shrink: 0;
  border-radius: var(--radius-full);
  user-select: none;

  width: 2rem;
  height: 2rem;
}

.avatar[data-size="sm"] {
  width: 1.5rem;
  height: 1.5rem;
}

.avatar[data-size="lg"] {
  width: 2.5rem;
  height: 2.5rem;
}

.image {
  width: 100%;
  height: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: var(--radius-full);
}

.fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);

  background: var(--muted);
  color: var(--muted-foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.avatar[data-size="sm"] .fallback {
  font-size: var(--text-xs);
}

.badge {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 10;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border-radius: var(--radius-full);
  user-select: none;

  background: var(--primary);
  color: var(--primary-foreground);

  /* Anel na cor da página, nos dois modos. */
  outline: 2px solid var(--background);
}

.avatar[data-size="sm"] .badge {
  width: 0.5rem;
  height: 0.5rem;
}

.avatar[data-size="sm"] .badge > svg {
  display: none;
}

.avatar[data-size="default"] .badge {
  width: 0.625rem;
  height: 0.625rem;
}

.avatar[data-size="default"] .badge > svg {
  width: 0.5rem;
  height: 0.5rem;
}

.avatar[data-size="lg"] .badge {
  width: 0.75rem;
  height: 0.75rem;
}

.avatar[data-size="lg"] .badge > svg {
  width: 0.5rem;
  height: 0.5rem;
}

.group {
  display: flex;
  margin-left: 0;
}

.group > [data-slot="avatar"] + [data-slot="avatar"],
.group > [data-slot="avatar"] + .groupCount {
  margin-left: calc(var(--space-2) * -1);
}

/* O anel separa os avatares sobrepostos com a cor da página. */
.group > [data-slot="avatar"] {
  outline: 2px solid var(--background);
}

.groupCount {
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);

  width: 2rem;
  height: 2rem;

  background: var(--muted);
  color: var(--muted-foreground);
  font-size: var(--text-sm);

  outline: 2px solid var(--background);
}

.groupCount > svg {
  width: 1rem;
  height: 1rem;
}

.group:has([data-slot="avatar"][data-size="lg"]) .groupCount {
  width: 2.5rem;
  height: 2.5rem;
}

.group:has([data-slot="avatar"][data-size="sm"]) .groupCount {
  width: 1.5rem;
  height: 1.5rem;
}

.group:has([data-slot="avatar"][data-size="lg"]) .groupCount > svg {
  width: 1.25rem;
  height: 1.25rem;
}

.group:has([data-slot="avatar"][data-size="sm"]) .groupCount > svg {
  width: 0.75rem;
  height: 0.75rem;
}
`;export{n as default};
