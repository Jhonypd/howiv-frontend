"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Mail, MapPin, Phone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatarData } from "@/lib/utils"
import type { MunicipioDto, UnidadeDetalheDto } from "@/types/unidade"

type UnidadeInformacoesProps = {
  unidade: UnidadeDetalheDto
}

const IMAGEM_FALLBACK =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"

function obterRotuloUnidade(nome: string) {
  const [primeira, segunda] = nome.split(" ")

  if (primeira && segunda) {
    return `${primeira} ${segunda}`
  }

  return "Unidade de conservação"
}

function formatarMunicipios(municipios: MunicipioDto[]) {
  if (municipios?.length) {
    if (typeof municipios[0] === "string") {
      return municipios
    }

    return municipios.map(
      (municipio) => `${municipio.nome} / ${municipio.estado}`
    )
  }

  if (municipios[0]?.estado) {
    return municipios.map((municipio) => municipio.estado)
  }

  return []
}

export function UnidadeInformacoes({ unidade }: UnidadeInformacoesProps) {
  const municipios = formatarMunicipios(unidade.municipios)
  const imagem = unidade.imagem ?? IMAGEM_FALLBACK

  return (
    <section className="overflow-hidden rounded-[2rem] border border-border/70 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.08)]">
      <div className="relative">
        <div className="absolute top-6 left-6 z-20 md:top-8 md:left-8">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-white/40 bg-white/15 px-4 text-white backdrop-blur hover:bg-white/25 hover:text-white"
          >
            <Link href="/">
              <ArrowLeft className="size-4" />
              Voltar
            </Link>
          </Button>
        </div>

        <div className="relative h-90 w-full md:h-90">
          <Image
            src={imagem}
            alt={unidade.nome}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
          <Badge className="rounded-full bg-emerald-400 px-3 py-1 text-[13px] font-semibold text-emerald-950">
            {obterRotuloUnidade(unidade.nome)}
          </Badge>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-semibold tracking-tight md:text-6xl">
            {unidade.nome}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80 md:text-base">
            <span className="flex items-center gap-2">
              <MapPin className="size-4" />
              {municipios.join(" • ") || "Municípios não informados"}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              Criada em {formatarData(unidade.dataCriacao)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-6 md:p-8">
        <section className="rounded-[1.5rem] border border-border/70 bg-white/90 p-5 md:p-6">
          <h2 className="text-xl font-semibold text-foreground">
            Sobre a unidade
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground md:text-base">
            {unidade.descricao}
          </p>
        </section>

        <section className="grid gap-6 rounded-[1.5rem] border border-border/70 bg-white p-5 md:grid-cols-[1.3fr_0.9fr] md:p-6">
          <div className="rounded-[1.25rem] bg-emerald-50/50 p-5">
            <p className="text-sm font-medium text-emerald-700">
              Instituição responsável
            </p>
            <h3 className="mt-3 max-w-2xl text-2xl leading-tight font-semibold text-foreground">
              {unidade.instituicao?.nome ?? "Instituição não informada."}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Órgão responsável pela gestão institucional e pelos canais
              oficiais de atendimento vinculados a esta unidade.
            </p>
          </div>

          <div className="rounded-[1.25rem] border border-border/60 bg-white p-5">
            <h3 className="text-lg font-semibold text-foreground">Contato</h3>
            <div className="mt-5 grid gap-5 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="text-foreground/70">E-mail institucional</p>
                  <p className="mt-1 font-medium text-foreground">
                    {unidade.instituicao?.email ?? "Não informado"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <Phone className="size-4" />
                </span>
                <div>
                  <p className="text-foreground/70">Telefone</p>
                  <p className="mt-1 font-medium text-foreground">
                    {unidade.instituicao?.telefone ?? "Não informado"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}
