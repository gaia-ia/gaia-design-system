const t=`/*
 * O sonner injeta o próprio CSS com seletores de atributo. Os seletores
 * daqui repetem atributos de propósito, para vencer os dele sem !important.
 */

.toaster .toast[data-styled="true"] {
  font-size: var(--text-sm);
  box-shadow: var(--shadow-lg);
}

.toaster .toast[data-styled="true"]:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  box-shadow: var(--shadow-lg);
}

/* Toast invertido: superfície escura no claro e vice-versa, como o tooltip. */
.toaster[data-sonner-toaster] .toast[data-sonner-toast][data-invert="true"] {
  --normal-bg: var(--foreground-strong);
  --normal-text: var(--background);
  --normal-border: var(--foreground-strong);
}

/* -------------------- Ícones -------------------- */

.toaster .toast [data-icon] svg {
  width: 16px;
  height: 16px;
}

.toaster .toast[data-type="success"] [data-icon] {
  color: var(--success);
}

.toaster .toast[data-type="info"] [data-icon] {
  color: var(--info);
}

.toaster .toast[data-type="warning"] [data-icon] {
  color: var(--warning);
}

.toaster .toast[data-type="error"] [data-icon] {
  color: var(--destructive);
}

.spinner {
  animation: spin calc(var(--duration-slow) * 4) linear infinite;
}

/* -------------------- Textos -------------------- */

.toaster .toast[data-styled="true"] .description {
  color: var(--foreground-soft);
}

.toaster .toast[data-rich-colors="true"][data-styled="true"] .description,
.toaster[data-sonner-toaster] .toast[data-invert="true"] .description {
  color: inherit;
}

/* -------------------- Botões -------------------- */

.toaster .toast[data-styled="true"] .actionButton[data-button] {
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--primary-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
}

.toaster .toast[data-styled="true"] .actionButton[data-button]:hover {
  background: var(--primary-hover);
}

.toaster .toast[data-styled="true"] .cancelButton[data-button][data-cancel] {
  border-radius: var(--radius-sm);
  background: var(--secondary);
  color: var(--secondary-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
}

.toaster
  .toast[data-styled="true"]
  .cancelButton[data-button][data-cancel]:hover {
  background: var(--secondary-hover);
}

.toaster .toast[data-styled="true"] .closeButton[data-close-button]:hover {
  border-color: var(--input);
  background: var(--accent);
  color: var(--accent-foreground);
}

.toaster .toast[data-styled="true"] .actionButton[data-button]:focus-visible,
.toaster
  .toast[data-styled="true"]
  .cancelButton[data-button][data-cancel]:focus-visible,
.toaster
  .toast[data-styled="true"]
  .closeButton[data-close-button]:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  box-shadow: none;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
  }
}
`;export{t as default};
