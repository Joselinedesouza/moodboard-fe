import { useEffect, useRef, useState } from "react"
import html2canvas from "html2canvas"

import SearchBar from "../components/SearchBar"
import ImageGrid from "../components/grid/ImageGrid"
import Spinner from "../components/ui/Spinner"
import Alert from "../components/ui/Alert"
import ImagePreviewModal from "../components/ui/modal/ImagePreviewModal"
import BoardGrid from "../components/board/BoardGrid"

import { searchPexelsImages } from "../services/pexelsApi"
import { mockImages } from "../data/mockImages"
import { loadFromStorage, saveToStorage } from "../utils/storage"
import type { MoodImage } from "../types/image"

import Navbar from "../components/ui/Navbar"

const BOARD_KEY = "moodboard.board"

export default function Home() {
  const [images, setImages] = useState<MoodImage[]>(mockImages)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [selected, setSelected] = useState<MoodImage | null>(null)

  const [board, setBoard] = useState<MoodImage[]>(
    loadFromStorage<MoodImage[]>(BOARD_KEY, [])
  )

  const [isExporting, setIsExporting] = useState(false)
  const boardRef = useRef<HTMLDivElement | null>(null)

  /* =========================
     Persist board
     ========================= */
  useEffect(() => {
    saveToStorage(BOARD_KEY, board)
  }, [board])

  /* =========================
     Search
     ========================= */
  const handleSearch = async (query: string) => {
    setError(null)
    setLoading(true)

    try {
      const results = await searchPexelsImages(query, 18)
      setImages(results)

      if (results.length === 0) setError("No results. Try another mood.")
    } catch {
      setError("Pexels request failed. Check API key and try again.")
    } finally {
      setLoading(false)
    }
  }

  /* =========================
     Export helpers (base64)
     ========================= */
  const toDataUrl = async (url: string): Promise<string> => {
    const res = await fetch(url, { mode: "cors" })
    const blob = await res.blob()

    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(String(reader.result))
      reader.onerror = () => reject(new Error("FileReader failed"))
      reader.readAsDataURL(blob)
    })
  }

  /**
   * Crea un nodo "safe" (NO Tailwind / NO oklab) da esportare con html2canvas.
   * Usiamo solo stili inline con hex/rgba.
   */
  const buildExportNode = async (): Promise<HTMLDivElement> => {
    const root = document.createElement("div")
    root.style.background = "#0f172a"
    root.style.color = "#ffffff"
    root.style.padding = "16px"
    root.style.borderRadius = "16px"
    root.style.width = "1120px"
    root.style.fontFamily =
      "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"

    const title = document.createElement("div")
    title.textContent = "My MoodBoard"
    title.style.fontSize = "18px"
    title.style.fontWeight = "700"
    title.style.marginBottom = "10px"
    root.appendChild(title)

    const grid = document.createElement("div")
    grid.style.display = "grid"
    grid.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))"
    grid.style.gap = "12px"
    root.appendChild(grid)

    for (const item of board) {
      const card = document.createElement("div")
      card.style.position = "relative"
      card.style.overflow = "hidden"
      card.style.borderRadius = "16px"
      card.style.border = "1px solid rgba(255,255,255,0.12)"
      card.style.background = "rgba(255,255,255,0.04)"

      const img = document.createElement("img")
      img.alt = item.alt
      img.style.width = "100%"
      img.style.height = "160px"
      img.style.objectFit = "cover"
      img.style.display = "block"
      img.crossOrigin = "anonymous"
      img.referrerPolicy = "no-referrer"

      // base64 (se fallisce, usa l'url originale senza bloccare tutto)
      try {
        img.src = await toDataUrl(item.src)
      } catch {
        img.src = item.src
      }

      const caption = document.createElement("div")
      caption.textContent = item.alt
      caption.style.position = "absolute"
      caption.style.left = "0"
      caption.style.right = "0"
      caption.style.bottom = "0"
      caption.style.padding = "10px"
      caption.style.fontSize = "12px"
      caption.style.fontWeight = "600"
      caption.style.color = "rgba(255,255,255,0.92)"
      caption.style.background =
        "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))"
      caption.style.whiteSpace = "nowrap"
      caption.style.overflow = "hidden"
      caption.style.textOverflow = "ellipsis"

      card.appendChild(img)
      card.appendChild(caption)
      grid.appendChild(card)
    }

    // fuori schermo, ma renderizzato
    root.style.position = "fixed"
    root.style.left = "-99999px"
    root.style.top = "0"
    document.body.appendChild(root)

    return root
  }

  /* =========================
     Export Board PNG (OKLAB FIX)
     ========================= */
  const exportBoard = async () => {
    if (isExporting) return
    if (board.length === 0) return

    setIsExporting(true)

    let exportNode: HTMLDivElement | null = null

    try {
      exportNode = await buildExportNode()

      // aspetta layout
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve())
      )

      const canvas = await html2canvas(exportNode, {
        backgroundColor: "#0f172a",
        scale: 2,
      })

      const link = document.createElement("a")
      link.download = "my-moodboard.png"
      link.href = canvas.toDataURL("image/png")
      link.click()
    } catch (err) {
      console.error("Export failed:", err)
      alert("Export failed. Open console (F12) to see the error.")
    } finally {
      if (exportNode) document.body.removeChild(exportNode)
      setIsExporting(false)
    }
  }

  /* =========================
     Grid / Modal
     ========================= */
  const handleSelect = (img: MoodImage) => setSelected(img)

  /* =========================
     Board logic
     ========================= */
  const addToBoard = (img: MoodImage) => {
    setBoard((prev) => {
      if (prev.some((x) => x.id === img.id)) return prev
      return [img, ...prev]
    })
  }

  const removeFromBoard = (id: string) => {
    setBoard((prev) => prev.filter((x) => x.id !== id))
  }

  const isAlreadyInBoard = (id?: string) => {
    if (!id) return false
    return board.some((x) => x.id === id)
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
    <Navbar />

      {/* ================= HEADER ================= */}
     <header className="relative overflow-hidden py-24 text-center px-4">
  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-900/20 via-zinc-900 to-zinc-900" />
<h1 className="text-5xl md:text-6xl font-bold tracking-wide" 
style={{ fontFamily: "'Love Ya Like A Sister', cursive" }}>
  MoodBoard
</h1>
<p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
  Create visual moodboards from a single keyword.
  Explore images, colors and vibes in one place.
</p>

        <div className="mt-10">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        {/* Board */}
        <section className="mb-12">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div>
              <h2 className="text-xl font-semibold">My Board</h2>
              <p className="text-sm text-white/60 mt-1">
                Saved locally on this device.
              </p>
            </div>

            <button
              type="button"
              onClick={exportBoard}
              disabled={board.length === 0 || isExporting}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500 disabled:opacity-50 transition"
            >
              {isExporting ? "Exporting..." : "Export PNG"}
            </button>
          </div>

          {/* UI board normale (può restare Tailwind, non lo usiamo per export) */}
          <div
            ref={boardRef}
            style={{
              backgroundColor: "#0f172a",
              color: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
            }}
          >
            <BoardGrid
              items={board}
              onRemove={removeFromBoard}
              onSelect={(img) => setSelected(img)}
            />
          </div>
        </section>

        {/* Results */}
        {error && <Alert title="Error" message={error} />}

        {loading ? (
          <Spinner />
        ) : (
          <ImageGrid images={images} onSelect={handleSelect} />
        )}
      </main>

      {/* ================= MODAL ================= */}
      <ImagePreviewModal
        open={selected !== null}
        image={selected}
        onClose={() => setSelected(null)}
        onAddToBoard={addToBoard}
        alreadyInBoard={isAlreadyInBoard(selected?.id)}
      />
    </div>
  )
}
