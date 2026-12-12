import { SidebarInset, SidebarProvider } from "@workspace/ui/components/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "./components/app-header"
import { TaskRow } from "./components/task-row"
import type { Task, Subtask } from "@/lib/types"
import { useState } from "react"
import { AddTaskInput } from "./components/add-task-input"
import { toDateKey } from "@/lib/date"
import { createSampleData } from "@/data/sample"

export function App() {
  const [today] = useState(() => toDateKey(new Date()))
  const [initial] = useState(() => createSampleData(today))
  const [tasks, setTasks] = useState<Task[]>(initial.tasks)
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completedAt:
                task.completedAt === null ? new Date().toISOString() : null,
            }
          : task
      )
    )
  }
  const addTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      notes: "",
      priority: "medium",
      projectId: null,
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: new Date().toISOString(),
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
      <AppSidebar projects={initial.projects} />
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
                task={task}
                project={initial.projects.find((p) => p.id === task.projectId)}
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
