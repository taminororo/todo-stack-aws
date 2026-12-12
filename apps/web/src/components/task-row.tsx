import { Calendar, Check, ChevronDown, ListChecks } from "lucide-react"
import type { Project, Task } from "@/lib/types"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@workspace/ui/components/collapsible"
import { SubtaskList } from "./subtask-list"

const PRIORITY_STYLES = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-blue-100 text-blue-700",
}

const PRIORITY_LABELS = {
  high: "High",
  medium: "Medium",
  low: "Low",
}

type TaskRowProps = {
  task: Task
  project: Project | undefined
  onToggle: () => void
  onToggleSubtask: (subtaskId: string) => void
  onDeleteSubtask: (subtaskId: string) => void
  onAddSubtask: (title: string) => void
}

export function TaskRow({
  task,
  project,
  onToggle,
  onToggleSubtask,
  onDeleteSubtask,
  onAddSubtask,
}: TaskRowProps) {
  const { title, priority, subtasks } = task
  const done = task.completedAt !== null
  const doneCount = subtasks.filter((subtask) => subtask.done).length
  const hasSubtasks = subtasks.length > 0
  return (
    <>
      <Collapsible className="border-t">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggle}
              className={`flex size-5 items-center justify-center rounded-full border-2 ${
                done
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-gray-400"
              }`}
            >
              {done && <Check className="size-3" strokeWidth={3} />}
            </button>
            <span
              className={`font-medium ${done ? "text-muted-foreground line-through" : ""}`}
            >
              {title}
            </span>
            <span
              className={`rounded px-1.5 text-xs ${PRIORITY_STYLES[priority]}`}
            >
              {PRIORITY_LABELS[priority]}
            </span>
            {project && (
              <span className="rounded bg-gray-100 px-1.5 text-xs text-gray-600">
                {project.name}
              </span>
            )}
          </div>
          <div className="flex items-center gap-6 px-4">
            <CollapsibleTrigger
              className={`group/trigger flex items-center gap-1.5 rounded-md border px-2 py-1 text-sm data-panel-open:border-blue-200 data-panel-open:bg-blue-50 data-panel-open:text-blue-700 ${
                hasSubtasks ? "" : "border-dashed"
              }`}
            >
              <ListChecks className="size-4" />
              {hasSubtasks ? `${doneCount}/${subtasks.length}` : "Add subtask"}
              <ChevronDown className="size-4 transition-transform group-data-panel-open/trigger:rotate-180" />
            </CollapsibleTrigger>
            <div className="flex w-20 items-center justify-end gap-1 text-sm text-muted-foreground">
              <Calendar className="size-4" />
              <span>{task.due ?? ""}</span>
            </div>
          </div>
        </div>
        <CollapsibleContent>
          <SubtaskList
            subtasks={subtasks}
            onToggleSubtask={onToggleSubtask}
            onDeleteSubtask={onDeleteSubtask}
            onAddSubtask={onAddSubtask}
          />
        </CollapsibleContent>
      </Collapsible>
    </>
  )
}
