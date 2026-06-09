import { type ReactNode } from "react"

import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { cn, type ClasseFundoPagina } from "@/lib/utils"

type LayoutPublicoProps = {
  children: ReactNode
  className?: string
  containerClassName?: string
  fundo?: ClasseFundoPagina
}

export function LayoutPublico({
  children,
  className,
  containerClassName,
  fundo,
}: LayoutPublicoProps) {
  return (
    <div className={cn("relative min-h-screen overflow-hidden", className)}>
      <div
        className={cn("absolute inset-x-0 top-0 -z-10 h-112", fundo?.className)}
        style={{ backgroundImage: fundo?.imagem }}
      />
      <Header />
      <main
        className={cn(
          "mx-auto flex w-full flex-col gap-8 px-6 py-24 sm:max-w-9/12 lg:px-10",
          containerClassName
        )}
      >
        {children}
      </main>
      <Footer />
    </div>
  )
}
