const n=`import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Recursos</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul style={{ width: 240 }}>
              <li>
                <NavigationMenuLink href="#analises">
                  Análises
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#arquivos">
                  Arquivos
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#ajuda"
            className={navigationMenuTriggerStyle}
          >
            Ajuda
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
`;export{n as default};
