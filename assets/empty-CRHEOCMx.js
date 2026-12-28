const n=`import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@gaia-dev/ui";
import { FolderIcon } from "lucide-react";

export default function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon aria-hidden />
        </EmptyMedia>
        <EmptyTitle>Nenhum projeto ainda</EmptyTitle>
        <EmptyDescription>Crie o primeiro para começar.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Criar projeto</Button>
      </EmptyContent>
    </Empty>
  );
}
`;export{n as default};
