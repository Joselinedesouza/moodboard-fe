import { Link } from "react-router-dom"
import { NavGlowButton } from "./NavGlowButton"

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-zinc-900/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* LOGO */}
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-white flex items-center gap-4"
        >
             <NavGlowButton label="MoodBoard"/>
        </Link>

        {/* BUTTONS */}
        <div className="flex items-center gap-4">
          <NavGlowButton label="Pexels" href="https://www.pexels.com" />
        </div>
      </div>
    </nav>
  )
}