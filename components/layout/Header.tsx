import Link from "next/link"
import { Leaf } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 z-30 w-full border-b border-border/60 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-12 flex-col items-center justify-center rounded-2xl bg-linear-to-br from-emerald-600 to-green-500 text-white shadow-lg shadow-emerald-600/20">
            <Leaf className="size-4" />
            IMA
          </span>
          <span className="flex flex-col">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-emerald-700 uppercase">
              Unidades de Conservação de Proteção Integral
            </span>
          </span>
        </Link>
      </div>
    </header>
  )
}
