"use client"

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

import { obterBaseUrlApi } from "@/lib/api/api-base-url"
import type { ApiResponse } from "@/types/api-response"
import type {
  Comunicacao,
  ComunicacaoApi,
  CriarComunicacaoPayload,
  ListarComunicacoesResponseDto,
  StatusComunicacao,
} from "@/types/comunicacao"
import type {
  UnidadeDetalheDto,
  UnidadeDetalheResponseDto,
  UnidadeListagemItemDto,
  UnidadeListagemResponseDto,
} from "@/types/unidade"

const IMAGEM_FALLBACK =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"

function extrairResultado<T>(response: ApiResponse<T>) {
  return response.dados ?? response.resultado
}

function extrairListaUnidades(
  response: ApiResponse<UnidadeListagemResponseDto> | undefined
) {
  if (!response) {
    return []
  }

  const resultado = extrairResultado(response)

  return resultado?.unidades ?? []
}

function extrairListaComunicacoes(
  response: ApiResponse<ListarComunicacoesResponseDto> | undefined
) {
  if (!response) {
    return []
  }

  const resultado = extrairResultado(response)

  return resultado?.comunicacoes ?? []
}


function normalizarComunicacao(comunicacao: ComunicacaoApi): Comunicacao {
  const status: StatusComunicacao =
    comunicacao.status === 1 ? "Analisada" : "Em análise"

  return {
    ...comunicacao,
    status,
    idUnidade: String(comunicacao.idUnidade),
    descricaoResumida:
      comunicacao.descricaoResumida ?? comunicacao.descricaoDetalhada,
  }
}

function ordenarComunicacoes(comunicacoes: Comunicacao[]) {
  return [...comunicacoes].sort(
    (primeira, segunda) =>
      new Date(segunda.dataHoraEnvio).getTime() -
      new Date(primeira.dataHoraEnvio).getTime()
  )
}

function extrairUnidadeDetalhe(
  response: ApiResponse<UnidadeDetalheDto | UnidadeDetalheResponseDto>
) {
  const resultado = extrairResultado(response)

  if (!resultado) {
    return null
  }

  if ("unidade" in resultado) {
    return resultado.unidade
  }

  return resultado
}

export const unidadesApi = createApi({
  reducerPath: "unidadesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: obterBaseUrlApi(),
  }),
  keepUnusedDataFor: 0,
  tagTypes: ["Unidades", "Unidade", "Comunicacoes"],
  endpoints: (builder) => ({
    listarUnidades: builder.query<UnidadeListagemItemDto[], void>({
      query: () => "/api/unidades/listar",
      transformResponse: (response: ApiResponse<UnidadeListagemResponseDto>) =>
        extrairListaUnidades(response).map((unidade) => ({
          ...unidade,
          imagem: unidade.imagem ?? IMAGEM_FALLBACK,
        })),
      providesTags: ["Unidades"],
    }),
    obterUnidadePorId: builder.query<UnidadeDetalheDto, string>({
      query: (id) => `/api/unidades/obterPorId/${id}`,
      transformResponse: (
        response: ApiResponse<UnidadeDetalheDto | UnidadeDetalheResponseDto>
      ) => {
        const resultado = extrairUnidadeDetalhe(response)

        if (!resultado) {
          throw new Error("Unidade não encontrada.")
        }

        return {
          ...resultado,
          imagem: resultado.imagem ?? IMAGEM_FALLBACK,
        }
      },
      providesTags: (_resultado, _erro, id) => [{ type: "Unidade", id }],
    }),
    listarComunicacoesPorUnidade: builder.query<Comunicacao[], string>({
      query: (id) => `/api/unidades/listarComunicacoes/${id}`,
      transformResponse: (
        response: ApiResponse<ListarComunicacoesResponseDto>
      ) =>
        ordenarComunicacoes(
          extrairListaComunicacoes(response).map(normalizarComunicacao)
        ),
      providesTags: (_resultado, _erro, id) => [{ type: "Comunicacoes", id }],
    }),
    criarComunicacao: builder.mutation<Comunicacao, CriarComunicacaoPayload>({
      query: (body) => ({
        url: "/api/comunicacoes/inserir",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<ComunicacaoApi>) => {
        const resultado = extrairResultado(response)

        if (!resultado) {
          throw new Error("A API não retornou os dados da comunicação criada.")
        }

        return normalizarComunicacao(resultado)
      },
      invalidatesTags: (_resultado, _erro, { idUnidade }) => [
        { type: "Comunicacoes", id: String(idUnidade) },
      ],
    }),
  }),
})

export const {
  useCriarComunicacaoMutation,
  useListarComunicacoesPorUnidadeQuery,
  useListarUnidadesQuery,
  useObterUnidadePorIdQuery,
} = unidadesApi
