type Props = {
  title: string
  message?: string
}

export default function Alert({ title, message }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="font-semibold">{title}</p>
      {message && <p className="mt-1 text-sm text-white/70">{message}</p>}
    </div>
  )
}