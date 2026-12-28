const n=`import {
  Avatar,
  AvatarFallback,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@ana.lima</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div style={{ display: "flex", gap: 12 }}>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <div>
            <strong>Ana Lima</strong>
            <p style={{ color: "var(--muted-foreground)" }}>Time de design</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
`;export{n as default};
