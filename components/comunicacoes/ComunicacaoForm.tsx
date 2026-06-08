"use client"

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import { useState, type ChangeEvent, type FormEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCriarComunicacaoMutation } from "@/lib/api/comunicacoes-api"

type ComunicacaoFormProps = {
  unidadeId: string
  unidadeNome: string
  onCancelar: () => void
  onSucesso: () => void
}

type EstadoFormulario = {
  titulo: string
  descricaoDetalhada: string
  emailComunicante: string
}

const ESTADO_INICIAL: EstadoFormulario = {
  titulo: "",
  descricaoDetalhada: "",
  emailComunicante: "",
}

function obterMensagemErro(
  erro: FetchBaseQueryError | SerializedError | Error | unknown
) {
  if (erro instanceof Error) {
    return erro.message
  }

  if (erro && typeof erro === "object") {
    if ("status" in erro) {
      const data = (erro as FetchBaseQueryError).data

      if (data && typeof data === "object" && "mensagem" in data) {
        const mensagem = data.mensagem

        if (typeof mensagem === "string" && mensagem.trim()) {
          return mensagem
        }
      }
    }

    if ("message" in erro && typeof erro.message === "string") {
      return erro.message
    }
  }

  return "Não foi possível enviar a comunicação."
}

export function ComunicacaoForm({
  unidadeId,
  unidadeNome,
  onCancelar,
  onSucesso,
}: ComunicacaoFormProps) {
  const [formulario, setFormulario] = useState<EstadoFormulario>(ESTADO_INICIAL)
  const [mensagemConfirmacao, setMensagemConfirmacao] = useState<string | null>(
    null
  )
  const [criarComunicacao, { isLoading: estaEnviando }] =
    useCriarComunicacaoMutation()

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target

    setFormulario((estadoAtual) => ({
      ...estadoAtual,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !formulario.titulo.trim() ||
      !formulario.descricaoDetalhada.trim() ||
      !formulario.emailComunicante.trim()
    ) {
      toast.error("Preencha todos os campos obrigatórios.")
      return
    }

    try {
      const comunicacao = await criarComunicacao({
        ...formulario,
        titulo: formulario.titulo.trim(),
        descricaoDetalhada: formulario.descricaoDetalhada.trim(),
        emailComunicante: formulario.emailComunicante.trim(),
        idUnidade: unidadeId,
      }).unwrap()

      setFormulario(ESTADO_INICIAL)
      setMensagemConfirmacao(
        `Comunicação ${comunicacao.codigo} criada para ${unidadeNome}.`
      )
      toast.success("Comunicação criada com sucesso.")
      onSucesso()
    } catch (error) {
      toast.error(obterMensagemErro(error))
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor="titulo">Título</Label>
        <Input
          id="titulo"
          name="titulo"
          value={formulario.titulo}
          onChange={handleChange}
          placeholder="Ex.: Solicitação de vistoria técnica"
          className="h-11 rounded-2xl"
          disabled={estaEnviando}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="descricaoDetalhada">Descrição</Label>
        <Textarea
          id="descricaoDetalhada"
          name="descricaoDetalhada"
          value={formulario.descricaoDetalhada}
          onChange={handleChange}
          placeholder="Informe os detalhes da comunicação, descrevendo a situação observada e demais informações relevantes."
          className="min-h-40 rounded-2xl"
          disabled={estaEnviando}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="emailComunicante">E-mail</Label>
        <Input
          id="emailComunicante"
          name="emailComunicante"
          type="email"
          value={formulario.emailComunicante}
          onChange={handleChange}
          placeholder="nome@exemplo.com"
          className="h-11 rounded-2xl"
          disabled={estaEnviando}
        />
      </div>

      {mensagemConfirmacao ? (
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-sm text-emerald-700">
          {mensagemConfirmacao}
        </div>
      ) : null}

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancelar}
          disabled={estaEnviando}
          className="rounded-full px-5"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={estaEnviando}
          className="rounded-full px-5 shadow-sm shadow-emerald-600/10"
        >
          Enviar comunicação
        </Button>
      </div>
    </form>
  )
}
