const n=`/* -------------------- FieldSet / FieldLegend -------------------- */

.fieldSet {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.fieldSet:has(> [data-slot="checkbox-group"]),
.fieldSet:has(> [data-slot="radio-group"]) {
  gap: var(--space-3);
}

.legend {
  margin-bottom: var(--space-3);
  padding: 0;
  color: var(--foreground-strong);
  font-family: var(--font-heading);
  font-weight: var(--font-weight-medium);
}

.legend[data-variant="legend"] {
  font-size: var(--text-base);
}

.legend[data-variant="label"] {
  font-family: inherit;
  font-size: var(--text-sm);
}

/* -------------------- FieldGroup -------------------- */

/* Contêiner das container queries do Field responsivo. */
.fieldGroup {
  container: field-group / inline-size;
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
}

.fieldGroup[data-slot="checkbox-group"] {
  gap: var(--space-3);
}

.fieldGroup > [data-slot="field-group"] {
  gap: var(--space-4);
}

/* -------------------- Field -------------------- */

.field {
  display: flex;
  gap: var(--space-3);
  width: 100%;
}

.field[data-invalid="true"] {
  color: var(--destructive);
}

/* Vertical: tudo empilhado, ocupando a largura. */
/* Mesma distância que os campos com \`label\` próprio (Input, Select…). */
.field[data-orientation="vertical"] {
  gap: var(--space-1-5);
  flex-direction: column;
}

.field[data-orientation="vertical"] > * {
  width: 100%;
}

/* Horizontal: controle e rótulo lado a lado. */
.field[data-orientation="horizontal"] {
  flex-direction: row;
  align-items: center;
}

.field[data-orientation="horizontal"] > [data-slot="field-label"] {
  flex: auto;
}

.field[data-orientation="horizontal"]:has(> [data-slot="field-content"]) {
  align-items: flex-start;
}

.field[data-orientation="horizontal"]:has(> [data-slot="field-content"])
  > :is([role="checkbox"], [role="radio"]) {
  margin-top: 1px;
}

/* Responsivo: empilhado até o FieldGroup ter 28rem; depois, lado a lado. */
.field[data-orientation="responsive"] {
  flex-direction: column;
}

.field[data-orientation="responsive"] > * {
  width: 100%;
}

@container field-group (min-width: 28rem) {
  .field[data-orientation="responsive"] {
    flex-direction: row;
    align-items: center;
  }

  .field[data-orientation="responsive"] > * {
    width: auto;
  }

  .field[data-orientation="responsive"] > [data-slot="field-label"] {
    flex: auto;
  }

  .field[data-orientation="responsive"]:has(> [data-slot="field-content"]) {
    align-items: flex-start;
  }

  .field[data-orientation="responsive"]:has(> [data-slot="field-content"])
    > :is([role="checkbox"], [role="radio"]) {
    margin-top: 1px;
  }
}

/* -------------------- FieldContent -------------------- */

.content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-1-5);
  line-height: var(--leading-tight);
}

/* -------------------- FieldLabel / FieldTitle -------------------- */

/* O atributo vence a classe do Label base. */
.label[data-slot="field-label"],
.title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: fit-content;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
  user-select: none;
}

.field[data-disabled="true"] .label,
.field[data-disabled="true"] .title {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Rótulo que envolve um Field: vira um cartão de escolha. */
.label:has(> [data-slot="field"]) {
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition:
    background-color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out);
}

.label > [data-slot="field"] {
  padding: var(--space-4);
}

.label:has([data-state="checked"], input:checked) {
  border-color: var(--primary);
  background: var(--primary-soft);
}

/* -------------------- FieldDescription -------------------- */

.description {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-normal);
  line-height: var(--leading-normal);
}

.field[data-orientation="horizontal"] .description {
  text-wrap: balance;
}

.description:nth-last-child(2) {
  margin-top: calc(var(--space-1) * -1);
}

.field[data-orientation="vertical"] > .description,
.description:last-child {
  margin-top: 0;
}

[data-variant="legend"] + .description {
  margin-top: calc(var(--space-1-5) * -1);
}

.description > a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.description > a:hover {
  color: var(--primary);
}

/* -------------------- FieldSeparator -------------------- */

.separator {
  position: relative;
  height: 20px;
  margin-block: calc(var(--space-2) * -1);
  font-size: var(--text-sm);
}

.separatorLine {
  position: absolute;
  inset-inline: 0;
  top: 50%;
  height: 1px;
  background: var(--border);
}

/* Com texto, a linha vira duas, uma de cada lado. Assim o texto não precisa de
   fundo e o separador serve em qualquer superfície. */
.separator[data-content="true"] {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.separator[data-content="true"] .separatorLine {
  display: none;
}

.separator[data-content="true"]::before,
.separator[data-content="true"]::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--border);
}

.separatorContent {
  color: var(--muted-foreground);
}

/* -------------------- FieldError -------------------- */

.error {
  color: var(--destructive);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-normal);
}

.errorList {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin: 0 0 0 var(--space-4);
  padding: 0;
  list-style: disc;
}
`;export{n as default};
