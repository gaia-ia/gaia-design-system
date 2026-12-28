const n=`import { Button, Spinner } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Spinner />
      <Button disabled>
        <Spinner aria-hidden />
        Enviando
      </Button>
    </div>
  );
}
`;export{n as default};
