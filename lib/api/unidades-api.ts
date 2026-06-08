"use client"

import type { ApiResponse } from "@/types/api-response"

import type {
  UnidadeDetalheDto,
  UnidadeDetalheResponseDto,
  UnidadeListagemItemDto,
  UnidadeListagemResponseDto,
} from "@/types/unidade"
import { apiBase } from "./api-base"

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

export const unidadesApi = apiBase.injectEndpoints({
  endpoints: (builder) => ({
    listarUnidades: builder.query<UnidadeListagemItemDto[], void>({
      query: () => "/unidades/listar",
      transformResponse: (response: ApiResponse<UnidadeListagemResponseDto>) =>
        extrairListaUnidades(response).map((unidade) => ({
          ...unidade,
          imagem: unidade.imagem ?? IMAGEM_FALLBACK,
        })),
      providesTags: ["Unidades"],
    }),
    obterUnidadePorId: builder.query<UnidadeDetalheDto, string>({
      query: (id) => `/unidades/obterPorId/${id}`,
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
  }),
})

export const { useListarUnidadesQuery, useObterUnidadePorIdQuery } = unidadesApi
