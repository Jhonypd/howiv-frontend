import { UnidadeCard } from "@/components/unidades/UnidadeCard"
import type { UnidadeListagemItemDto } from "@/types/unidade"

type UnidadeListProps = {
  unidades: UnidadeListagemItemDto[]
  carregando: boolean
}

export function UnidadeList({ unidades, carregando }: UnidadeListProps) {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {carregando ? (
        <div className="rounded-[1.75rem] border border-dashed border-border/80 bg-white/80 p-10 text-center text-muted-foreground md:col-span-2 xl:col-span-4">
          Carregando unidades...
        </div>
      ) : null}

      {unidades.map((unidade) => (
        <UnidadeCard key={unidade.id} unidade={unidade} />
      ))}

      {!carregando && unidades.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border/80 bg-white/80 p-10 text-center text-muted-foreground md:col-span-2 xl:col-span-4">
          Nenhuma unidade foi retornada pela API.
        </div>
      ) : null}
    </section>
  )
}
