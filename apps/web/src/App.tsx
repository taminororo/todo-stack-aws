import { SidebarInset, SidebarProvider } from "@workspace/ui/components/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "./components/app-header"

export function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <main>
          <AppHeader />
          <div className="flex min-h-svh p-6">
            <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
              <div className="p-8">
                <h1 className="text-3xl font-bold">Today</h1>
                <p className="text-sm text-muted-foreground">Today</p>
                <h2 className="mt-6 font-medium">Task</h2>

              </div>
              <div className="font-mono text-xs text-muted-foreground">
                (Press <kbd>d</kbd> to toggle dark mode)
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
