const n=`import { AspectRatio } from "@gaia-dev/ui";

const box = {
  display: "grid",
  placeItems: "center",
  height: "100%",
  borderRadius: "var(--radius-lg)",
  background: "var(--primary-soft)",
  color: "var(--primary-soft-foreground)",
};

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <AspectRatio ratio={16 / 9}>
        <div style={box}>16 : 9</div>
      </AspectRatio>
    </div>
  );
}
`;export{n as default};
