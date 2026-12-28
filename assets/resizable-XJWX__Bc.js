const e=`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@gaia-dev/ui";

const group = {
  width: "100%",
  height: 180,
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-lg)",
};

const panel = { display: "grid", placeItems: "center", height: "100%" };

export default function Example() {
  return (
    <ResizablePanelGroup direction="horizontal" style={group}>
      <ResizablePanel defaultSize={35} minSize={20}>
        <div style={panel}>Lista</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={65} minSize={20}>
        <div style={panel}>Detalhe</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
`;export{e as default};
