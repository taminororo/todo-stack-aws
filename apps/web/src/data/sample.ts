import { addDays, parseDateKey } from "@/lib/date"
import type { Project, SavedData, Task } from "@/lib/types"

const projects: Project[] = [
  { id: "work", name: "Work", color: "#5b8def" },
  { id: "personal", name: "Personal", color: "#4caf6e" },
  { id: "fitness", name: "Fitness", color: "#e9a23b" },
]

// Local date key + time -> ISO string
function at(key: string, hour: number, minute = 0): string {
  const date = parseDateKey(key)
  date.setHours(hour, minute)
  return date.toISOString()
}

// Due dates and timestamps are relative to `today`, so every view has data on any day
export function createSampleData(today: string): SavedData {
  const yesterday = addDays(today, -1)

  const tasks: Task[] = [
    // Today
    {
      id: "1",
      title: "Update fitness schedule",
      notes: "",
      projectId: "personal",
      priority: "low",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 9),
      subtasks: [],
    },
    {
      // No subtasks done
      id: "2",
      title: "Draft team update email",
      notes: "Send before the Friday standup.",
      projectId: "work",
      priority: "medium",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 10),
      subtasks: [
        { id: "1", title: "Collect weekly highlights", done: false },
        { id: "2", title: "Write first draft", done: false },
      ],
    },
    {
      // Two high-priority tasks, newer one listed first: ties should sort by createdAt
      id: "3",
      title: "Plan weekly meal prep",
      notes: "",
      projectId: "personal",
      priority: "high",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 11),
      subtasks: [],
    },
    {
      id: "4",
      title: "Reply to the client about the contract",
      notes: "",
      projectId: "work",
      priority: "high",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 8),
      subtasks: [],
    },
    {
      // Subtasks partly done (1/3)
      id: "5",
      title: "Brainstorm new campaign",
      notes: "",
      projectId: "personal",
      priority: "medium",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 12),
      subtasks: [
        { id: "1", title: "List target audiences", done: true },
        { id: "2", title: "Sketch three concepts", done: false },
        { id: "3", title: "Pick a shortlist", done: false },
      ],
    },
    {
      // Very long title: should truncate on mobile
      id: "6",
      title:
        "Prepare the quarterly review presentation including the revenue breakdown, the hiring plan and the risks for next year",
      notes: "",
      projectId: "work",
      priority: "low",
      due: today,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -5), 13),
      subtasks: [],
    },

    // Overdue
    {
      // 1 day late (singular label)
      id: "7",
      title: "Submit expense report",
      notes: "",
      projectId: "work",
      priority: "high",
      due: addDays(today, -1),
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -6), 9),
      subtasks: [],
    },
    {
      // 3 days late, repeating weekly
      id: "8",
      title: "Water the plants",
      notes: "",
      projectId: null,
      priority: "low",
      due: addDays(today, -3),
      completedAt: null,
      repeat: "weekly",
      createdAt: at(addDays(today, -15), 9),
      subtasks: [],
    },

    // Upcoming
    {
      // Tomorrow
      id: "9",
      title: "Book dentist appointment",
      notes: "",
      projectId: "personal",
      priority: "medium",
      due: addDays(today, 1),
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -4), 9),
      subtasks: [],
    },
    {
      // Tomorrow, repeating daily
      id: "10",
      title: "Take vitamins",
      notes: "",
      projectId: null,
      priority: "low",
      due: addDays(today, 1),
      completedAt: null,
      repeat: "daily",
      createdAt: at(addDays(today, -4), 10),
      subtasks: [],
    },
    {
      // Within a week (shown as weekday)
      id: "11",
      title: "Prepare slides for the design review",
      notes: "",
      projectId: "work",
      priority: "high",
      due: addDays(today, 4),
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -4), 11),
      subtasks: [{ id: "1", title: "Collect screenshots", done: false }],
    },
    {
      // More than 7 days out (shown as date)
      id: "12",
      title: "Renew passport",
      notes: "Bring the old passport and a photo.",
      projectId: "personal",
      priority: "medium",
      due: addDays(today, 20),
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -4), 12),
      subtasks: [],
    },
    {
      // Always next year or later (shown with year)
      id: "13",
      title: "Plan the summer trip",
      notes: "",
      projectId: null,
      priority: "low",
      due: addDays(today, 400),
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -4), 13),
      subtasks: [],
    },

    // No due date (Inbox)
    {
      // With project
      id: "14",
      title: "Read the new design guidelines",
      notes: "",
      projectId: "work",
      priority: "medium",
      due: null,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -7), 9),
      subtasks: [],
    },
    {
      // Without project
      id: "15",
      title: "Clean up the downloads folder",
      notes: "",
      projectId: null,
      priority: "low",
      due: null,
      completedAt: null,
      repeat: null,
      createdAt: at(addDays(today, -7), 10),
      subtasks: [],
    },

    // Completed
    {
      // Completed today, all subtasks done
      id: "16",
      title: "Review project proposal",
      notes: "",
      projectId: "work",
      priority: "high",
      due: today,
      completedAt: at(today, 10),
      repeat: null,
      createdAt: at(addDays(today, -6), 9),
      subtasks: [
        { id: "1", title: "Read the draft", done: true },
        { id: "2", title: "Leave comments", done: true },
      ],
    },
    {
      // Completed at 00:30 local: the previous day in UTC
      id: "17",
      title: "Back up the laptop",
      notes: "",
      projectId: null,
      priority: "low",
      due: null,
      completedAt: at(today, 0, 30),
      repeat: null,
      createdAt: at(addDays(today, -8), 9),
      subtasks: [],
    },
    {
      // Completed yesterday, due earlier
      id: "18",
      title: "Pay the electricity bill",
      notes: "",
      projectId: "personal",
      priority: "medium",
      due: addDays(today, -5),
      completedAt: at(yesterday, 18),
      repeat: null,
      createdAt: at(addDays(today, -10), 9),
      subtasks: [],
    },
    {
      // Fitness has no open tasks
      id: "19",
      title: "Morning run",
      notes: "",
      projectId: "fitness",
      priority: "medium",
      due: yesterday,
      completedAt: at(yesterday, 7),
      repeat: null,
      createdAt: at(addDays(today, -9), 9),
      subtasks: [],
    },
  ]

  return { version: 1, tasks, projects }
}
