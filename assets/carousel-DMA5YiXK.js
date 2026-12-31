const e=`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@gaia-dev/ui";

const slide = {
  display: "grid",
  placeItems: "center",
  height: 160,
  borderRadius: "var(--radius-lg)",
  background: "var(--muted)",
};

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 400, paddingInline: 48 }}>
      <Carousel aria-label="Destaques">
        <CarouselContent>
          {[1, 2, 3].map((item) => (
            <CarouselItem key={item}>
              <div style={slide}>{item} de 3</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
`;export{e as default};
