import { Link } from "react-router-dom"

type Props = {
  label: string
  to?: string
  href?: string
}

export function NavGlowButton({ label, to, href }: Props) {
  const base =
    "relative px-4 py-2 text-sm font-medium text-white/60 transition"

  const content = (
    <span className="relative z-10">{label}</span>
  )

  const classes =
    "group overflow-hidden rounded-md " +
    "hover:text-white"

  const glow =
    "absolute inset-0 -translate-x-full " +
    "bg-gradient-to-r from-transparent via-blue-400/40 to-transparent " +
    "group-hover:translate-x-full transition-transform duration-700"

  if (to) {
    return (
      <Link to={to} className={`${base} ${classes}`}>
        <span className={glow} />
        {content}
      </Link>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${classes}`}
    >
      <span className={glow} />
      {content}
    </a>
  )
}
