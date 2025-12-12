import type { MoodImage } from "../../types/image"

type Props = {
  image: MoodImage
  onClick?: (img: MoodImage) => void
}

export default function ImageCard({ image, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={() => onClick?.(image)}
      className="group relative overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 hover:ring-indigo-500/60 transition"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-90" />

      <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
        <p className="text-sm font-semibold text-white/90 line-clamp-1">
          {image.alt}
        </p>
        {image.photographer && (
          <p className="text-xs text-white/60">
            by {image.photographer}
          </p>
        )}
      </div>
    </button>
  )
}
