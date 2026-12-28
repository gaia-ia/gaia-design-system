const a=`import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@gaia-dev/ui";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const data = [
  { mes: "Jan", acessos: 186 },
  { mes: "Fev", acessos: 305 },
  { mes: "Mar", acessos: 237 },
  { mes: "Abr", acessos: 173 },
  { mes: "Mai", acessos: 209 },
  { mes: "Jun", acessos: 264 },
];

const config: ChartConfig = {
  acessos: { label: "Acessos", color: "var(--chart-1)" },
};

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <ChartContainer
        config={config}
        aria-label="Acessos por mês, de janeiro a junho"
      >
        <BarChart data={data}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="mes" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="acessos" fill="var(--color-acessos)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
`;export{a as default};
