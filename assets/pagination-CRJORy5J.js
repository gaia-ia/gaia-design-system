const a=`import { PaginationAll } from "@gaia-dev/ui";
import { useState } from "react";

export default function Example() {
  const [page, setPage] = useState(3);

  return <PaginationAll page={page} totalPages={10} onPageChange={setPage} />;
}
`;export{a as default};
