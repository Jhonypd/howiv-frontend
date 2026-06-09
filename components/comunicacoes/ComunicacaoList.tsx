import { Plus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ComunicacaoCard } from "@/components/comunicacoes/ComunicacaoCard"
import type { Comunicacao } from "@/types/comunicacao"

type ComunicacaoListProps = {
  comunicacoes: Comunicacao[]
  carregando: boolean
  quantidade: number
  onNovaComunicacao: () => void
}

export function ComunicacaoList({
  comunicacoes,
  carregando,
  quantidade,
  onNovaComunicacao,
}: ComunicacaoListProps) {
  return (
    <section className="rounded-[2rem] border border-border/70 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.05)] backdrop-blur md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Comunicações
          </h2>
          {quantidade > 0 && (
            <Badge className="rounded-md bg-emerald-100 text-emerald-700">
              {quantidade}
            </Badge>
          )}
        </div>

        <Button
          type="button"
          onClick={onNovaComunicacao}
          className="rounded-full px-5"
        >
          <Plus className="size-4" />
          Nova comunicação
        </Button>
      </div>

      <div className="mt-6 grid gap-4">
        {carregando ? (
          <div className="rounded-[1.5rem] border border-dashed border-border/70 bg-white/70 p-8 text-center text-sm text-muted-foreground">
            Carregando comunicações...
          </div>
        ) : null}

        {comunicacoes.map((comunicacao) => (
          <ComunicacaoCard key={comunicacao.id} comunicacao={comunicacao} />
        ))}

        {!carregando && comunicacoes.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-border/70 bg-white/70 p-8 text-center text-sm text-muted-foreground">
            Nenhuma comunicação foi encontrada para esta unidade.
          </div>
        ) : null}
      </div>
    </section>
  )
}
