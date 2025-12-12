import type { MoodImage } from "../../../types/image"
import Modal from "./Modal"

type Props = {
  open: boolean
  image: MoodImage | null
  onClose: () => void
  onAddToBoard?: (img: MoodImage) => void
  alreadyInBoard?: boolean
}

export default function ImagePreviewModal({
  open,
  image,
  onClose,
  onAddToBoard,
  alreadyInBoard,
}: Props) {
  const downloadImage = () => {
    if (!image) return

    const safeName = (image.alt || "mood-image")
      .trim()
      .replace(/[^\w-]+/g, "_")
      .slice(0, 60)

    const a = document.createElement("a")
    a.href = image.src
    a.download = `${safeName}.jpg`
    a.rel = "noreferrer"
    a.click()
  }

  return (
    <Modal open={open} title={image?.alt} onClose={onClose}>
      {!image ? null : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-xl font-bold">{image.alt}</h3>

            {image.photographer && (
              <p className="mt-2 text-white/60">
                Photographer:{" "}
                <span className="text-white/80">{image.photographer}</span>
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500 transition"
              >
                OK
              </button>

              <button
                type="button"
                onClick={() => onAddToBoard?.(image)}
                disabled={alreadyInBoard}
                className="rounded-xl bg-white/10 px-5 py-3 font-semibold hover:bg-white/15 disabled:opacity-50 disabled:hover:bg-white/10 transition"
              >
                {alreadyInBoard ? "Added ✓" : "Add to Board"}
              </button>

              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(image.src)}
                className="rounded-xl bg-white/10 px-5 py-3 font-semibold hover:bg-white/15 transition"
              >
                Copy image URL
              </button>

              <button
                type="button"
                onClick={downloadImage}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold hover:bg-emerald-500 transition"
              >
                Download image
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
