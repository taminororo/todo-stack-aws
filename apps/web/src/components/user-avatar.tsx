import { User } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { cn } from "@workspace/ui/lib/utils"

type UserAvatarProps = {
  name: string
  src?: string
  className?: string
}

export function UserAvatar({ name, src, className }: UserAvatarProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Avatar className="size-10">
        {src && <AvatarImage src={src} alt={name} />}
        <AvatarFallback className="bg-muted text-muted-foreground">
          <User className="size-5" />
        </AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  )
}
