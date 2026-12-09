export type Priority = "high" | "medium" | "low"
export type Repeat = "daily" | "weekly"

export type Project = {
  id: string
  name: string
  color: string
}

export type Subtask = {
  id: string
  title: string
  done: boolean
}

export type Task = {
  id: string
  title: string
  notes: string
  projectId: string | null   // null はプロジェクトなし
  priority: Priority
  due: string | null         // 日付キー "2026-11-25"。期限なしは null
  completedAt: string | null // 完了した日時（ISO 形式）。未完了は null
  repeat: Repeat | null      
  createdAt: string          // 同じ優先度の中で並べるときの基準
  subtasks: Subtask[]
}

// localStorage に保存する形
export type SavedData = {
  version: 1
  tasks: Task[]
  projects: Project[]
}
