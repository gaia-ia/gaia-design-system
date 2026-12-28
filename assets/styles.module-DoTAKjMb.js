const n=`:global([data-radix-popper-content-wrapper]) [data-combobox-popper] {
  pointer-events: auto;
}

.wrapper {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.label {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
}

/* Campo no padrão shadcn: borda --input, fundo transparente, foco --ring. */
.trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 36px;
  padding: 5px 12px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-size: var(--text-sm);
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.trigger:hover {
  border-color: var(--input-hover);
}

.trigger:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger[aria-invalid="true"] {
  border-color: var(--destructive);
}

/* Resumo da seleção: só para leitores de tela (compõe o nome do combobox). */
.trigger > .srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.values {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding-right: 10px;
  overflow: hidden;
}

.placeholder {
  color: var(--muted-foreground);
}

.chevron {
  flex-shrink: 0;
  color: var(--foreground-subtle);
}

.badge {
  display: flex;
  align-items: center;
  max-width: 100%;
  border-radius: var(--radius-sm);
}

.badgeLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.badgeRemoveBtn {
  display: block;
  width: 16px;
  height: 16px;
  padding: 0;
  border: none;
  border-radius: var(--radius-full);
  background: none;
  color: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: var(--ring-width) solid var(--ring);
    outline-offset: 0;
  }

  > div {
    display: flex;
    align-items: center;
    width: 16px;
    height: 16px;
    padding: 2px;
    border-radius: var(--radius-full);
    cursor: pointer;

    &:hover {
      background: color-mix(in srgb, currentColor 20%, transparent);
    }
  }
}

.badgeToggle {
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
}

.badgeRemoveIcon {
  width: 12px;
  height: 12px;
}

.popoverContent {
  width: var(--radix-popper-anchor-width);
  padding: 0;
}

.itemLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.itemCheck {
  margin-left: auto;
}
`;export{n as default};
