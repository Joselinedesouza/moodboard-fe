import { useState } from "react"

type Props = {
  onSearch?: (query: string) => void
  loading?: boolean
}

export default function SearchBar({ onSearch, loading }: Props) {
  const [query, setQuery] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    onSearch?.(q)
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Type a mood (es. sea,forest,blue...)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 rounded-xl bg-white/5 px-4 py-3 text-white placeholder-white/40 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500 disabled:opacity-60 transition"
      >
        {loading ? "Loading..." : "Generate"}
      </button>
    </form>
  )
}
