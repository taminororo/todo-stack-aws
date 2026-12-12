const MS_PER_DAY = 86400000


function parseDateKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number)
  return new Date(year, month - 1, day)
}


export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}


export function addDays(key: string, n: number): string {
  const date = parseDateKey(key)
  date.setDate(date.getDate() + n)
  return toDateKey(date)
}

export function diffDays(from: string, to: string): number {
  const ms = parseDateKey(to).getTime() - parseDateKey(from).getTime()
  // Round to avoid off-by-one errors from DST
  return Math.round(ms / MS_PER_DAY)
}
