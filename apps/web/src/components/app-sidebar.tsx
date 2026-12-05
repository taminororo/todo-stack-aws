import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@workspace/ui/components/sidebar"
import { NavProjects } from "./nav-projects"
import { TodoStatusButton } from "./todo-status-button"
import { UserAvatar } from "./user-avatar"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <UserAvatar name="taro"></UserAvatar>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <TodoStatusButton icon="today" label="Today" count={4} selected />
        <TodoStatusButton icon="upcoming" label="Upcoming" count={3} />
        <TodoStatusButton icon="completed" label="Completed" />
        <TodoStatusButton icon="anytime" label="Anytime" />
        <NavProjects />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
