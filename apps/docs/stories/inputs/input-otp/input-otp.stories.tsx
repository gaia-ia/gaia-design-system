import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { type ComponentProps, useState } from "react";

const meta: Meta<typeof InputOTP> = {
  title: "Components/inputs/InputOTP",
  component: InputOTP,
  tags: ["autodocs"],
  argTypes: {
    maxLength: {
      control: { type: "number" },
      description: "Quantidade de caracteres do código",
    },
    pattern: {
      control: { type: "text" },
      description:
        "Regex dos caracteres aceitos (ex.: `REGEXP_ONLY_DIGITS`, reexportado pelo DS)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o campo",
    },
    "aria-invalid": {
      control: { type: "boolean" },
      description: "Marca o código como inválido (bordas vermelhas)",
    },
    onComplete: {
      action: "complete",
      description: "Chamado quando todas as casas são preenchidas",
    },
  },
  args: {
    maxLength: 6,
    "aria-label": "Código de verificação",
  },
};

export default meta;
type Story = StoryObj<typeof InputOTP>;

// As props do input-otp aceitam `render` ou `children`; as histórias usam
// sempre `children`, então tiramos `render` dos args antes de espalhar.
type BaseArgs = Omit<ComponentProps<typeof InputOTP>, "render" | "children">;

const SixSlots = () => (
  <>
    <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
      <InputOTPSlot index={2} />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      <InputOTPSlot index={3} />
      <InputOTPSlot index={4} />
      <InputOTPSlot index={5} />
    </InputOTPGroup>
  </>
);

export const Default: Story = {
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};

export const OnlyDigits: Story = {
  args: {
    pattern: REGEXP_ONLY_DIGITS,
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <InputOTPGroup>
        {Array.from({ length: 6 }, (_, index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
};

export const Separated: Story = {
  args: {
    pattern: REGEXP_ONLY_DIGITS_AND_CHARS,
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
};

const ControlledExample = () => {
  const [value, setValue] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <InputOTP
        maxLength={6}
        value={value}
        onChange={setValue}
        aria-label="Código de verificação"
      >
        <SixSlots />
      </InputOTP>
      <span style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        {value === ""
          ? "Digite o código enviado por e-mail."
          : `Digitado: ${value}`}
      </span>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledExample />,
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
    defaultValue: "123456",
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "123",
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};
