"use client"

import { useState } from "react"

import { NovaComunicacaoDialog } from "@/components/comunicacoes/NovaComunicacaoDialog"
import { ComunicacaoList } from "@/components/comunicacoes/ComunicacaoList"
import { UnidadeInformacoes } from "@/components/unidades/UnidadeInformacoes"
import { useListarComunicacoesPorUnidadeQuery } from "@/lib/api/comunicacoes-api"
import {
  useObterUnidadePorIdQuery,
} from "@/lib/api/unidades-api"

type UnidadeDetalhesConteudoProps = {
  id: string
}

export function UnidadeDetalhesConteudo({ id }: UnidadeDetalhesConteudoProps) {
  const [dialogAberto, setDialogAberto] = useState(false)
  const {
    data: unidade,
    error: erroUnidade,
    isLoading: carregandoUnidade,
  } = useObterUnidadePorIdQuery(id)
  const {
    data: comunicacoes = [],
    error: erroComunicacoes,
    isLoading: carregandoComunicacoes,
  } = useListarComunicacoesPorUnidadeQuery(id, {
    skip: !unidade,
  })

  const mensagemErroUnidade =
    erroUnidade && "status" in erroUnidade
      ? "Não foi possível carregar a unidade."
      : erroUnidade instanceof Error
        ? erroUnidade.message
        : null

  const mensagemErroComunicacoes =
    erroComunicacoes && "status" in erroComunicacoes
      ? "Não foi possível carregar as comunicações desta unidade."
      : erroComunicacoes instanceof Error
        ? erroComunicacoes.message
        : null

  return (
    <>
      {carregandoUnidade ? (
        <div className="rounded-[2rem] border border-border/70 bg-white/90 p-8 text-center text-muted-foreground">
          Carregando unidade...
        </div>
      ) : null}

      {mensagemErroUnidade ? (
        <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-8 text-center text-amber-900">
          {mensagemErroUnidade}
        </div>
      ) : null}

      {unidade ? (
        <>
          <UnidadeInformacoes unidade={unidade} />
          {mensagemErroComunicacoes ? (
            <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 text-center text-amber-900">
              {mensagemErroComunicacoes}
            </div>
          ) : null}
          <ComunicacaoList
            comunicacoes={comunicacoes}
            carregando={carregandoComunicacoes}
            quantidade={comunicacoes.length}
            onNovaComunicacao={() => setDialogAberto(true)}
          />
          <NovaComunicacaoDialog
            aberto={dialogAberto}
            onAbertoChange={setDialogAberto}
            unidadeId={unidade.id}
            unidadeNome={unidade.nome}
          />
        </>
      ) : null}
    </>
  )
}
