import type { MoodImage } from "../../types/image"
import ImageCard from "./ImageCard"

type Props = {
  images: MoodImage[]
  onSelect?: (img: MoodImage) => void
}

export default function ImageGrid({ images, onSelect }: Props) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((img) => (
        <ImageCard key={img.id} image={img} onClick={onSelect} />
      ))}
    </div>
  )
}
