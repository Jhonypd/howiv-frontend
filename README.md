# Howiv Frontend

Frontend em Next.js para visualização de Unidades de Conservação e envio de comunicações relacionadas a cada unidade.

## Visão Geral

A aplicação foi construída com `Next.js`, `React`, `TypeScript`, `Tailwind CSS` e `shadcn/ui`. O estado de dados remotos é gerenciado com `RTK Query`, concentrando a integração com a API em módulos dedicados dentro de `lib/api`.

Atualmente o fluxo principal da interface cobre:

- listagem de unidades de conservação;
- visualização dos detalhes de uma unidade;
- listagem de comunicações vinculadas à unidade;
- criação de nova comunicação.

## Ambientes Publicados

- Frontend: `https://howiv-frontend.vercel.app/`
- Backend: `https://howvi-backend.vercel.app/`

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Redux Toolkit` com `RTK Query`
- `shadcn/ui`
- `sonner` para notificações

## Requisitos

- `Node.js` 20 ou superior
- `npm`
- API backend disponível e acessível pela URL configurada em `NEXT_PUBLIC_API_BASE_URL`

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env` com base no exemplo:

```bash
copy .env.example .env
```

3. Ajuste a variável de ambiente:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

Para apontar para o backend publicado, use:

```env
NEXT_PUBLIC_API_BASE_URL=https://howvi-backend.vercel.app/api
```

## Execução

Ambiente de desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Executar a aplicação em produção:

```bash
npm run start
```

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento com Turbopack
- `npm run build`: gera o build de produção
- `npm run start`: sobe a aplicação compilada
- `npm run lint`: executa o ESLint
- `npm run format`: formata arquivos `ts` e `tsx` com Prettier
- `npm run typecheck`: executa a checagem de tipos com TypeScript

## Estrutura Principal

```text
app/
  page.tsx
  unidades/
    page.tsx
    [id]/page.tsx
components/
  comunicacoes/
  layout/
  providers/
  ui/
  unidades/
lib/
  api/
  store/
  utils.ts
types/
```

## Rotas da Interface

- `/`: página inicial com a listagem das unidades
- `/unidades`: listagem das unidades
- `/unidades/[id]`: detalhes da unidade e comunicações associadas

## Integração com a API

A base da integração fica em [lib/api/api-base.ts](/d:/ADS-UNIVALI/howiv-frontend/lib/api/api-base.ts:1), usando `fetchBaseQuery` com a URL definida em `NEXT_PUBLIC_API_BASE_URL`.

Os módulos atuais são:

- [lib/api/unidades-api.ts](/d:/ADS-UNIVALI/howiv-frontend/lib/api/unidades-api.ts:1): endpoints e hooks de unidades
- [lib/api/comunicacoes-api.ts](/d:/ADS-UNIVALI/howiv-frontend/lib/api/comunicacoes-api.ts:1): endpoints e hooks de comunicações

Endpoints consumidos pelo frontend:

- `GET /unidades/listar`
- `GET /unidades/obterPorId/:id`
- `GET /unidades/listarComunicacoes/:id`
- `POST /comunicacoes/inserir`

O frontend espera respostas no formato padronizado abaixo:

```ts
type ApiResponse<T> = {
  codigoHttp: number
  sucesso: boolean
  mensagem: string
  dados?: T
  resultado?: T
}
```

Os módulos de API também aplicam pequenas normalizações, como:

- uso de imagem fallback quando a API não retorna imagem;
- ordenação de comunicações por data de envio;
- mapeamento do status numérico da API para rótulos exibidos na interface.

## Estado Global

O store Redux fica em [lib/store/store.ts](/d:/ADS-UNIVALI/howiv-frontend/lib/store/store.ts:1) e é injetado no layout raiz por [components/providers/StoreProvider.tsx](/d:/ADS-UNIVALI/howiv-frontend/components/providers/StoreProvider.tsx:1).

## Observações

- O projeto usa alias de importação com `@/`.
- A aplicação depende da API para renderizar os dados principais.
- Se `NEXT_PUBLIC_API_BASE_URL` não estiver configurada, a camada base de API deve falhar já na inicialização.
- Em produção, o frontend publicado na Vercel consome o backend publicado em `https://howvi-backend.vercel.app/`.
