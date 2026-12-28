const e=`import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarUserMenu,
} from "@gaia-dev/ui";
import { CheckSquareIcon, FolderIcon, HomeIcon } from "lucide-react";

export default function Example() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Geral</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="Início">
                    <HomeIcon aria-hidden />
                    <span>Início</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Projetos">
                    <FolderIcon aria-hidden />
                    <span>Projetos</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Tarefas">
                    <CheckSquareIcon aria-hidden />
                    <span>Tarefas</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarUserMenu name="Ana Lima" description="ana@exemplo.com" />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div style={{ padding: 16 }}>
          <SidebarTrigger />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
`;export{e as default};
