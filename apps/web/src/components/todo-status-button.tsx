import { Button } from "@workspace/ui/components/button"
import { Star, Calendar, CircleCheck, Inbox } from "lucide-react"
import type { LucideIcon } from "lucide-react"

const ICONS = {
  today: Star,
  upcoming: Calendar,
  completed: CircleCheck,
  anytime: Inbox,
} satisfies Record<string, LucideIcon>

export type TodoStatusIcon = keyof typeof ICONS

type TodoStatusButtonProps = {
  icon: TodoStatusIcon
  label: string
  count?: number
  selected?: boolean
  onClick?: () => void
}

export function TodoStatusButton({
  icon,
  label,
  count,
  selected = false,
  onClick,
}: TodoStatusButtonProps) {
  const Icon = ICONS[icon]

  return (
    <Button
      variant={selected ? "secondary" : "ghost"}
      className="w-full justify-start gap-3"
      onClick={onClick}
    >
      <Icon className="size-5" />
      <span className="flex-1 text-left">{label}</span>
      {count !== undefined && (
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
          {count}
        </span>
      )}
    </Button>
  )
}
