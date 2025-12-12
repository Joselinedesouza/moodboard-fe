import type { MoodImage } from "../../types/image"
import ImageCard from "../grid/ImageCard"

type Props = {
  items: MoodImage[]
  onRemove: (id: string) => void
  onSelect?: (img: MoodImage) => void
}

export default function BoardGrid({ items, onRemove, onSelect }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/70">
        Your board is empty. Add images from the preview.
      </div>
    )
  }

  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((img) => (
        <div key={img.id} className="relative">
          <ImageCard image={img} onClick={onSelect} />
          <button
            type="button"
            onClick={() => onRemove(img.id)}
            className="absolute right-3 top-3 rounded-lg bg-black/60 px-3 py-2 text-xs font-semibold text-white hover:bg-black/75 transition"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}
