"use client"

import { useState, type FormEvent } from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { useListarUnidadesQuery } from "@/lib/api/unidades-api"
import { UnidadeList } from "@/components/unidades/UnidadeList"

export function UnidadeListagemConteudo() {
  const [busca, setBusca] = useState("")
  const [nomeFiltro, setNomeFiltro] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNomeFiltro(busca.trim())
  }

  const {
    data: unidades = [],
    error,
    isLoading,
  } = useListarUnidadesQuery(nomeFiltro ? { nome: nomeFiltro } : undefined)

  const mensagemErro =
    error && "status" in error
      ? "Não foi possível carregar as unidades pela API."
      : error instanceof Error
        ? error.message
        : null

  return (
    <>
      <section className="rounded-[2rem] border border-border/80 bg-white/90 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.05)] backdrop-blur md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold">
              Unidades de Conservação de Proteção Integral
            </h2>
          </div>

          <div className="w-full md:max-w-md">
            <form onSubmit={handleSubmit}>
              <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-muted/40 px-4 py-3">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <Input
                  value={busca}
                  onChange={(event) => setBusca(event.target.value)}
                  placeholder="Digite o nome da unidade e pressione Enter"
                  className="h-auto border-0 bg-transparent p-0 pl-2 text-lg font-semibold text-emerald-700 shadow-none focus-visible:ring-0"
                />
              </div>
            </form>
          </div>
        </div>

        {mensagemErro ? (
          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {mensagemErro}
          </div>
        ) : null}
      </section>

      <UnidadeList unidades={unidades} carregando={isLoading} />
    </>
  )
}
