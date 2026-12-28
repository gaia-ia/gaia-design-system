const e=`import { Skeleton } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Skeleton
        style={{ width: 40, height: 40, borderRadius: "var(--radius-full)" }}
      />
      <div style={{ display: "grid", gap: 8 }}>
        <Skeleton style={{ width: 200, height: 14 }} />
        <Skeleton style={{ width: 140, height: 14 }} />
      </div>
    </div>
  );
}
`;export{e as default};
