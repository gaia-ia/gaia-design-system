const n=`.container {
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

.required {
  margin-left: 4px;
  color: var(--destructive);
}

.wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

/* Gatilho: Button \`outline\` largo, como o DatePicker do shadcn. O seletor
   com atributo vence as regras base do Button sem \`!important\`. */
.trigger[data-slot="button"] {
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
