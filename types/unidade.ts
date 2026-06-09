export type InstituicaoDto = {
  id: string
  nome: string
  email?: string
  telefone?: string
}

export type MunicipioDto = {
  id: string
  nome: string
  estado: string
}

export type UnidadeListagemItemDto = {
  id: string
  nome: string
  descricao: string
  imagem?: string
  instituicao: InstituicaoDto
  municipios: MunicipioDto[]
  dataCriacao: string
}

export type UnidadeListagemResponseDto = {
  unidades: UnidadeListagemItemDto[]
}

export type FiltroListagemUnidadeDto = {
  nome?: string
  cidade?: string
  estado?: string
}

export type UnidadeDetalheDto = {
  id: string
  nome: string
  descricao: string
  dataCriacao: string
  imagem?: string
  instituicao: InstituicaoDto
  municipios: MunicipioDto[]
}

export type UnidadeDetalheResponseDto = {
  unidade: UnidadeDetalheDto
}
