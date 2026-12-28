const e=`import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupInput,
  NativeSelect,
  NativeSelectOption,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <FieldGroup style={{ width: "100%", maxWidth: 320 }}>
      <Field>
        <FieldLabel htmlFor="field-email">E-mail</FieldLabel>
        <InputGroup>
          <InputGroupInput id="field-email" placeholder="nome@exemplo.com" />
        </InputGroup>
        <FieldDescription>Só para avisos da conta.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="field-idioma">Idioma</FieldLabel>
        <NativeSelect id="field-idioma" defaultValue="pt">
          <NativeSelectOption value="pt">Português</NativeSelectOption>
          <NativeSelectOption value="en">English</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}
`;export{e as default};
