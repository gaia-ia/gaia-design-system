import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { ChevronsUpDownIcon } from "lucide-react";
import { type CSSProperties, useState } from "react";

const itemStyle: CSSProperties = {
  padding: "8px 16px",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-sm)",
};

const CollapsibleExample = ({
  defaultOpen = false,
  disabled = false,
}: {
  defaultOpen?: boolean;
  disabled?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
      style={{ display: "grid", gap: 8, width: 350 }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          paddingInline: 16,
        }}
      >
        <strong style={{ fontSize: "var(--text-sm)" }}>
          @acme marcou 3 repositórios
        </strong>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Recolher" : "Expandir"}
          >
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div style={itemStyle}>@radix-ui/primitives</div>
      <CollapsibleContent>
        <div style={{ display: "grid", gap: 8 }}>
          <div style={itemStyle}>@radix-ui/colors</div>
          <div style={itemStyle}>@stitches/react</div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

const meta: Meta<typeof CollapsibleExample> = {
  title: "Components/general/Collapsible",
  component: CollapsibleExample,
  tags: ["autodocs"],
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description: "Se começa aberto",
    },
    disabled: {
      control: "boolean",
      description: "Desabilita o gatilho (não abre nem fecha)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof CollapsibleExample>;

export const Default: Story = {
  args: {},
};

export const Aberto: Story = {
  args: { defaultOpen: true },
};

export const Desabilitado: Story = {
  args: { disabled: true },
};
