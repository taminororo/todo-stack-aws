import { useState } from "react"
import { Check, Plus, X } from "lucide-react"
import type { Subtask } from "@/lib/types"

type SubtaskListProps = {
  subtasks: Subtask[]
  onToggleSubtask: (subtaskId: string) => void
  onDeleteSubtask: (subtaskId: string) => void
  onAddSubtask: (title: string) => void
}

export function SubtaskList({
  subtasks,
  onToggleSubtask,
  onDeleteSubtask,
  onAddSubtask,
}: SubtaskListProps) {
  const [title, setTitle] = useState("")

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (trimmed === "") return
    onAddSubtask(trimmed)
    setTitle("")
  }
  return (
    <div className="mb-3 ml-2.5 border-l-2 pl-6">
      {subtasks.map((subtask) => (
        <div
          key={subtask.id}
          className="flex items-center justify-between py-1.5"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSubtask(subtask.id)}
              className={`flex size-4 items-center justify-center rounded-full border-2 ${
                subtask.done
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-gray-400"
              }`}
            >
              {subtask.done && <Check className="size-2.5" strokeWidth={3} />}
            </button>
            <span
              className={`text-sm ${subtask.done ? "text-muted-foreground line-through" : ""}`}
            >
              {subtask.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onDeleteSubtask(subtask.id)}
            className="px-4 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 py-1.5 pr-4"
      >
        <Plus className="size-4 text-muted-foreground" />
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a subtask"
          className="flex-1 rounded-md border px-3 py-1.5 text-sm outline-none"
        />
        <button type="submit" className="rounded-md border px-3 py-1.5 text-sm">
          Add
        </button>
      </form>
    </div>
  )
}
