import { Calendar, Check } from "lucide-react"

const PRIORITY_STYLES = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-blue-100 text-blue-700",
}

export type Priority = keyof typeof PRIORITY_STYLES

type TaskRowProps = {
  title: string
  priority: Priority
  project: string
  due: string
  done: boolean
  onToggle: () => void
}

export function TaskRow({
  title,
  priority,
  project,
  due,
  done,
  onToggle,
}: TaskRowProps) {
  return (
    <div className="flex items-center justify-between border-t py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggle}
          className={`flex size-5 items-center justify-center rounded-full border-2 ${
            done ? "border-blue-700 bg-blue-700 text-white" : "border-gray-400"
          }`}
        >
          {done && <Check className="size-3" strokeWidth={3} />}
        </button>
        <span
          className={`font-medium ${done ? "text-muted-foreground line-through" : ""}`}
        >
          {title}
        </span>
        <span className={`rounded px-1.5 text-xs ${PRIORITY_STYLES[priority]}`}>
          {priority}
        </span>
        <span className="rounded bg-gray-100 px-1.5 text-xs text-gray-600">
          {project}
        </span>
      </div>
      <div className="flex items-center gap-1 px-4 text-sm text-muted-foreground">
        <Calendar className="size-4" />
        <span>{due}</span>
      </div>
    </div>
  )
}
