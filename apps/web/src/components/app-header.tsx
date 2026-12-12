import { SidebarTrigger } from "@workspace/ui/components/sidebar"
import { InputGroupSearch } from "./search"

export function AppHeader() {
  return (
    <header className="flex h-14 items-center gap-2 border-b px-4">
      <SidebarTrigger />
      <InputGroupSearch></InputGroupSearch>
    </header>
  )
}
