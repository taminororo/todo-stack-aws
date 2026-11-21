import { useState } from "react"
import { Plus } from "lucide-react"

type AddTaskInputProps = {
  onAdd: (title: string) => void
}

export function AddTaskInput({ onAdd }: AddTaskInputProps) {
  const [title, setTitle] = useState("")

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (trimmed === "") return
    onAdd(trimmed)
    setTitle("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 flex items-center gap-2 rounded-lg border border-dashed px-4 py-3"
    >
      <Plus className="size-4 text-muted-foreground" />
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task to 'Today'..."
        className="flex-1 bg-transparent outline-none"
      />
    </form>
  )
}
