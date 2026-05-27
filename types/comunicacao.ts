export type StatusComunicacao = "Em análise" | "Analisada"
export type StatusComunicacaoApi = 0 | 1

export type ComunicacaoApi = {
  id: string
  codigo: number
  titulo: string
  descricaoResumida?: string
  descricaoDetalhada: string
  dataHoraEnvio: string
  status: StatusComunicacaoApi
  emailComunicante: string
  idUnidade: string
}

export type ListarComunicacoesResponseDto = {
  comunicacoes: ComunicacaoApi[]
}

export type CriarComunicacaoPayload = {
  titulo: string
  descricaoDetalhada: string
  emailComunicante: string
  idUnidade: string
}

export type Comunicacao = {
  id: string
  codigo: number
  titulo: string
  descricaoResumida: string
  descricaoDetalhada: string
  dataHoraEnvio: string
  status: StatusComunicacao
  emailComunicante: string
  idUnidade: string
}
