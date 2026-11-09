import { InputGroupSearch } from "./search"

export function AppHeader() {
  return (
    <header className="flex h-14 items-center gap-2 border-b px-4">
      <h1 className="mx-5 text-sm font-medium">Todos</h1>
      <InputGroupSearch></InputGroupSearch>
    </header>
  )
}
