const n=`import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <Card style={{ width: "100%", maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>Armazenamento</CardTitle>
        <CardDescription>6,2 GB de 10 GB em uso</CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={62} aria-label="Armazenamento em uso" />
      </CardContent>
      <CardFooter>
        <Button variant="outline">Gerenciar</Button>
      </CardFooter>
    </Card>
  );
}
`;export{n as default};
