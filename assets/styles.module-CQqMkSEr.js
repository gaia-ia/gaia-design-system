const e=`.label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  user-select: none;
}

/* Equivalente ao peer-disabled do shadcn: controle desabilitado dentro do
   label, logo depois dele ou logo antes dele. */
.label:has(:disabled),
.label:has(+ :disabled),
:disabled + .label {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Equivalente ao group-data-[disabled=true]: grupo/campo inteiro desabilitado. */
[data-disabled="true"] .label {
  pointer-events: none;
  opacity: 0.5;
}
`;export{e as default};
