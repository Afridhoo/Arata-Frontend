import { NavMain } from "@/components/nav-main";

import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import AvatarSimpleUse from "./AvatarSimpleUse";


import img from "../assets/LogoWebsite.png";

export function AppSidebar({ navMain, user }) {
  return (
    <Sidebar collapsible="offcanvas" className={"pl-1"}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <AvatarSimpleUse
                photo={img}
                noBage={true}
                size={"sm"}
                isActive={true}
              />
              <span className="font-semibold text-sm text-gray-500">
                Arata Dashboard
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
