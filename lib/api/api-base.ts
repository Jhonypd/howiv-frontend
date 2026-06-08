import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
export const obterBaseUrlApi = () => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim()

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL não foi configurada.")
  }

  return baseUrl
}

export const apiBase = createApi({
  reducerPath: "apiBase",
  baseQuery: fetchBaseQuery({
    baseUrl: obterBaseUrlApi(),
  }),
  endpoints: () => ({}),
  keepUnusedDataFor: 0,
  tagTypes: ["Unidades", "Unidade", "Comunicacoes"],
})
