const n=`import { Button } from "@gaia-dev/ui";
import { Link } from "react-router-dom";

// No lugar do ButtonLink, use o Button com \`asChild\`.
export default function Example() {
  return (
    <Button asChild>
      <Link to="/componentes/button">Ver o Button</Link>
    </Button>
  );
}
`;export{n as default};
