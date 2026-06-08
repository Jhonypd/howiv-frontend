import { ApiResponse } from "types/api-response"
import { apiBase } from "./api-base"
import {
  Comunicacao,
  ComunicacaoApi,
  CriarComunicacaoPayload,
  ListarComunicacoesResponseDto,
  StatusComunicacao,
} from "types/comunicacao"
function extrairResultado<T>(response: ApiResponse<T>) {
  return response.dados ?? response.resultado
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
export const comunicacoesApi = apiBase.injectEndpoints({
  endpoints: (builder) => ({
    listarComunicacoesPorUnidade: builder.query<Comunicacao[], string>({
      query: (id) => `/unidades/listarComunicacoes/${id}`,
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
        url: "/comunicacoes/inserir",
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
} = comunicacoesApi
