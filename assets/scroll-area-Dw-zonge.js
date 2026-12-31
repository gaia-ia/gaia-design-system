const n=`import { ScrollArea } from "@gaia-dev/ui";

const items = Array.from({ length: 20 }, (_, index) => \`Item \${index + 1}\`);

const frame = {
  width: 240,
  height: 180,
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-lg)",
};

export default function Example() {
  return (
    <ScrollArea aria-label="Lista de itens" style={frame}>
      <ul style={{ padding: 16 }}>
        {items.map((item) => (
          <li key={item} style={{ paddingBlock: 4 }}>
            {item}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
`;export{n as default};
