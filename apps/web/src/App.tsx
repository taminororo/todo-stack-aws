import { SidebarInset, SidebarProvider } from "@workspace/ui/components/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "./components/app-header"
import { TaskRow, type Priority } from "./components/task-row"
import { useState } from "react"
import { AddTaskInput } from "./components/add-task-input"

type Task = {
  id: number
  title: string
  priority: Priority
  project: string
  due: string
  done: boolean
}

// mock data
const initialTasks: Task[] = [
  {
    id: 1,
    title: "Update fitness schedule",
    priority: "Low",
    project: "Personal",
    due: "Today",
    done: false,
  },
  {
    id: 2,
    title: "Draft team update email",
    priority: "Medium",
    project: "Work",
    due: "Today",
    done: false,
  },
  {
    id: 3,
    title: "Plan weekly meal prep",
    priority: "High",
    project: "Personal",
    due: "Today",
    done: false,
  },
  {
    id: 4,
    title: "Review project proposal",
    priority: "High",
    project: "Work",
    due: "Today",
    done: true,
  },
]

export function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      priority: "Medium",
      project: "Personal",
      due: "Today",
      done: false,
    }
    setTasks((prev) => [...prev, newTask])
  }
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <main>
          <AppHeader />
          <div className="p-8">
            <h1 className="text-3xl font-bold">Today</h1>
            <p className="text-sm text-muted-foreground">Sunday, Nov 8</p>
            <h2 className="mt-6 font-medium">Tasks</h2>

            {tasks.map((task) => (
              <TaskRow
                key={task.id}
                title={task.title}
                priority={task.priority}
                project={task.project}
                due={task.due}
                done={task.done}
                onToggle={() => toggleTask(task.id)}
              />
            ))}
            <AddTaskInput onAdd={addTask} />
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            (Press <kbd>d</kbd> to toggle dark mode)
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
