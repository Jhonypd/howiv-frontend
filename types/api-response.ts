export type ApiResponse<T> = {
  codigoHttp: number
  sucesso: boolean
  mensagem: string
  dados?: T
  resultado?: T
}
