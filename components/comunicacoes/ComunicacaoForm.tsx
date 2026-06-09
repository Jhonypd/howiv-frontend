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

type CamposFormulario = keyof EstadoFormulario

type EstadoToque = Record<CamposFormulario, boolean>

const ESTADO_INICIAL: EstadoFormulario = {
  titulo: "",
  descricaoDetalhada: "",
  emailComunicante: "",
}

const ESTADO_TOQUE_INICIAL: EstadoToque = {
  titulo: false,
  descricaoDetalhada: false,
  emailComunicante: false,
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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
  const [camposTocados, setCamposTocados] =
    useState<EstadoToque>(ESTADO_TOQUE_INICIAL)
  const [mensagemConfirmacao, setMensagemConfirmacao] = useState<string | null>(
    null
  )
  const [criarComunicacao, { isLoading: estaEnviando }] =
    useCriarComunicacaoMutation()

  const titulo = formulario.titulo.trim()
  const descricaoDetalhada = formulario.descricaoDetalhada.trim()
  const emailComunicante = formulario.emailComunicante.trim()

  const erros = {
    titulo:
      titulo.length === 0
        ? "Informe o título."
        : titulo.length < 5
          ? "O título deve ter no mínimo 5 caracteres."
          : null,
    descricaoDetalhada:
      descricaoDetalhada.length === 0
        ? "Informe a descrição."
        : descricaoDetalhada.length < 10
          ? "A descrição deve ter no mínimo 10 caracteres."
          : null,
    emailComunicante:
      emailComunicante.length === 0
        ? "Informe o e-mail."
        : !EMAIL_REGEX.test(emailComunicante)
          ? "Informe um e-mail válido."
          : null,
  }

  const formularioValido = Object.values(erros).every((erro) => erro === null)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target

    setFormulario((estadoAtual) => ({
      ...estadoAtual,
      [name]: value,
    }))
  }

  function handleBlur(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = event.target

    setCamposTocados((estadoAtual) => ({
      ...estadoAtual,
      [name]: true,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formularioValido) {
      setCamposTocados({
        titulo: true,
        descricaoDetalhada: true,
        emailComunicante: true,
      })
      return
    }

    try {
      const comunicacao = await criarComunicacao({
        ...formulario,
        titulo,
        descricaoDetalhada,
        emailComunicante,
        idUnidade: unidadeId,
      }).unwrap()

      setFormulario(ESTADO_INICIAL)
      setCamposTocados(ESTADO_TOQUE_INICIAL)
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
          onBlur={handleBlur}
          placeholder="Ex.: Solicitação de vistoria técnica"
          className="h-11 rounded-2xl"
          aria-invalid={camposTocados.titulo && !!erros.titulo}
          disabled={estaEnviando}
        />
        {camposTocados.titulo && erros.titulo ? (
          <p className="text-sm text-destructive">{erros.titulo}</p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="descricaoDetalhada">Descrição</Label>
        <Textarea
          id="descricaoDetalhada"
          name="descricaoDetalhada"
          value={formulario.descricaoDetalhada}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Informe os detalhes da comunicação, descrevendo a situação observada e demais informações relevantes."
          className="min-h-40 rounded-2xl"
          aria-invalid={
            camposTocados.descricaoDetalhada && !!erros.descricaoDetalhada
          }
          disabled={estaEnviando}
        />
        {camposTocados.descricaoDetalhada && erros.descricaoDetalhada ? (
          <p className="text-sm text-destructive">{erros.descricaoDetalhada}</p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="emailComunicante">E-mail</Label>
        <Input
          id="emailComunicante"
          name="emailComunicante"
          type="email"
          value={formulario.emailComunicante}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="nome@exemplo.com"
          className="h-11 rounded-2xl"
          aria-invalid={
            camposTocados.emailComunicante && !!erros.emailComunicante
          }
          disabled={estaEnviando}
        />
        {camposTocados.emailComunicante && erros.emailComunicante ? (
          <p className="text-sm text-destructive">{erros.emailComunicante}</p>
        ) : null}
      </div>

      {mensagemConfirmacao ? (
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-sm text-emerald-700">
          {mensagemConfirmacao}
        </div>
      ) : null}

      <div className="flex justify-end gap-3 border-t-2 pt-5">
        <Button
          type="button"
          variant="outline"
          onClick={onCancelar}
          disabled={estaEnviando}
          className="min-w-40 rounded-full px-5 py-2 font-bold uppercase"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={estaEnviando || !formularioValido}
          className="min-w-40 rounded-full px-5 py-2 font-bold uppercase shadow-sm shadow-emerald-600/10"
        >
          Enviar
        </Button>
      </div>
    </form>
  )
}
