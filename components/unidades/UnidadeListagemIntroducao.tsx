"use client"

import { Leaf } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export function UnidadeListagemIntroducao() {
  return (
    <section className="max-w-4xl">
      <div>
        <Badge
          variant="outline"
          className="rounded-full border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700"
        >
          <Leaf className="size-3.5" />
          Unidades de Conservação de Proteção Integral
        </Badge>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">
          O IMA administra dez Unidades de Conservação de Proteção Integral
          importantes no Estado. Sete são da categoria Parque, mais flexíveis
          quanto aos usos da área e onde o acesso ao público é normatizado e
          permitido, e três da categoria Reserva, onde o manejo ambiental é
          bastante restrito e o acesso só permitido a pesquisadores.
        </p>
      </div>
    </section>
  )
}
