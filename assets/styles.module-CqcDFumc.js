const n=`.container {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
  width: 100%;
}

.label {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
}

.required {
  margin-left: var(--space-1);
  color: var(--destructive);
}

.wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
}

/* Gatilho: Button \`outline\` largo, como o DatePicker do shadcn. O seletor
   com atributo vence as regras base do Button sem \`!important\`. (O valor é
   "popover-trigger": o PopoverTrigger troca o do Button.) */
.trigger[data-slot] {
  width: 100%;
  justify-content: space-between;
  font-weight: var(--font-weight-normal);
}

.trigger .text {
  display: flex;
  flex: 1;
  align-items: center;
  color: inherit;
  font-size: var(--text-sm);
}

.trigger .placeholder {
  color: var(--muted-foreground);
}

.chevron {
  color: var(--foreground-subtle);
}

/* Campo e botão de limpar lado a lado, na mesma moldura. */
.field {
  position: relative;
}

.field[data-clearable] .trigger[data-slot] {
  padding-inline-end: calc(var(--control) + var(--space-2));
}

.clear {
  position: absolute;
  top: 50%;
  right: var(--space-1-5);
  translate: 0 -50%;
}

.popoverContent {
  width: auto;
  padding: 0;
}

.hint {
  color: var(--muted-foreground);
}

.error {
  color: var(--destructive);
}
`;export{n as default};
