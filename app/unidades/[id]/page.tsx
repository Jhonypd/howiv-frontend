import { LayoutPublico } from "@/components/layout/LayoutPublico"
import { UnidadeDetalhesConteudo } from "@/components/unidades/UnidadeDetalhesConteudo"

type PaginaUnidadeProps = {
  params: Promise<{ id: string }>
}

export default async function Page({ params }: PaginaUnidadeProps) {
  const { id } = await params

  return (
    <LayoutPublico>
      <UnidadeDetalhesConteudo id={id} />
    </LayoutPublico>
  )
}
