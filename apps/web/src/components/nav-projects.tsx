"use client"

import { ChevronDown } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@workspace/ui/components/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from "@workspace/ui/components/sidebar"
import type { Project } from "@/lib/types"

export function NavProjects({ projects }: { projects: Project[] }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((project) => (
          <Collapsible key={project.name} render={<SidebarMenuItem />}>
            <CollapsibleTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  className="group/trigger text-base"
                />
              }
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <span>{project.name}</span>
              <ChevronDown className="ml-auto transition-transform group-data-panel-open/trigger:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {/* TODO(human): project.todos を SidebarMenuSubItem / SidebarMenuSubButton で描画する */}
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
