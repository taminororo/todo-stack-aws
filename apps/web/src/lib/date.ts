const MS_PER_DAY = 86400000

// Parse as local midnight (new Date("2026-11-25") would be UTC)
export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number)
  return new Date(year, month - 1, day)
}

// Build from local parts (toISOString() would give the UTC date)
export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

// Add n days (negative to subtract); Date handles month/year rollover
export function addDays(key: string, n: number): string {
  const date = parseDateKey(key)
  date.setDate(date.getDate() + n)
  return toDateKey(date)
}

// Days from `from` to `to` (negative if `to` is earlier)
export function diffDays(from: string, to: string): number {
  const ms = parseDateKey(to).getTime() - parseDateKey(from).getTime()
  // Round to avoid off-by-one errors from DST
  return Math.round(ms / MS_PER_DAY)
}
