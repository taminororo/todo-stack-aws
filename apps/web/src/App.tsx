import { SidebarInset, SidebarProvider } from "@workspace/ui/components/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "./components/app-header"
import { TaskRow } from "./components/task-row"
import type { Priority, Subtask } from "@/lib/types"
import { useState } from "react"
import { AddTaskInput } from "./components/add-task-input"

type Task = {
  id: string
  title: string
  priority: Priority
  project: string
  due: string
  done: boolean
  subtasks: Subtask[]
}

// mock data
const initialTasks: Task[] = [
  {
    id: "1",
    title: "Update fitness schedule",
    priority: "low",
    project: "Personal",
    due: "Today",
    done: false,
    subtasks: [],
  },
  {
    id: "2",
    title: "Draft team update email",
    priority: "medium",
    project: "Work",
    due: "Today",
    done: false,
    subtasks: [
      { id: "1", title: "Collect weekly highlights", done: false },
      { id: "2", title: "Write first draft", done: false },
    ],
  },
  {
    id: "3",
    title: "Plan weekly meal prep",
    priority: "high",
    project: "Personal",
    due: "Today",
    done: false,
    subtasks: [],
  },
  {
    id: "4",
    title: "Review project proposal",
    priority: "high",
    project: "Work",
    due: "Today",
    done: true,
    subtasks: [
      { id: "1", title: "Read the draft", done: true },
      { id: "2", title: "Leave comments", done: true },
    ],
  },
  {
    id: "5",
    title: "Brainstorm new campaign",
    priority: "medium",
    project: "Personal",
    due: "Today",
    done: false,
    subtasks: [
      { id: "1", title: "List target audiences", done: true },
      { id: "2", title: "Sketch three concepts", done: false },
      { id: "3", title: "Pick a shortlist", done: false },
    ],
  },
]

export function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }
  const addTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      priority: "medium",
      project: "Personal",
      due: "Today",
      done: false,
      subtasks: [],
    }
    setTasks((prev) => [...prev, newTask])
  }
  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? { ...subtask, done: !subtask.done }
                  : subtask
              ),
            }
          : task
      )
    )
  }
  const deleteSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.filter(
                (subtask) => subtask.id !== subtaskId
              ),
            }
          : task
      )
    )
  }
  const addSubtask = (taskId: string, title: string) => {
    const newSubtask: Subtask = { id: crypto.randomUUID(), title, done: false }
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, subtasks: [...task.subtasks, newSubtask] }
          : task
      )
    )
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
                subtasks={task.subtasks}
                onToggle={() => toggleTask(task.id)}
                onToggleSubtask={(subtaskId) =>
                  toggleSubtask(task.id, subtaskId)
                }
                onDeleteSubtask={(subtaskId) =>
                  deleteSubtask(task.id, subtaskId)
                }
                onAddSubtask={(title) => addSubtask(task.id, title)}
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
