const e=`import { Calendar } from "@gaia-dev/ui";
import { useState } from "react";
import { ptBR } from "react-day-picker/locale";

export default function Example() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Calendar mode="single" locale={ptBR} selected={date} onSelect={setDate} />
  );
}
`;export{e as default};
