"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Building2, MapPinnedIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { UnidadeListagemItemDto } from "@/types/unidade"

type UnidadeCardProps = {
  unidade: UnidadeListagemItemDto
}

const IMAGEM_FALLBACK =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"

export function UnidadeCard({ unidade }: UnidadeCardProps) {
  const imagem = unidade.imagem ?? IMAGEM_FALLBACK

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-lg border-border/70 bg-white/90 shadow-[0_20px_65px_rgba(15,23,42,0.06)] transition-all duration-300 hover:shadow-[0_28px_90px_rgba(16,185,129,0.14)]">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={imagem}
          alt={unidade.nome}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <CardHeader className="pb-4">
        <Badge
          variant="outline"
          className="w-fit rounded-full border-emerald-200 bg-emerald-50 text-emerald-700"
        >
          Área protegida
        </Badge>
        <CardTitle className="mt-1 text-xl leading-tight">
          {unidade.nome}
        </CardTitle>
        <CardDescription className="line-clamp-4 min-h-24 leading-6">
          {unidade.descricao ?? "Sem descrição disponível."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Building2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
          <span>{unidade.instituicao.nome}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPinnedIcon className="mt-0.5 size-4 shrink-0 text-emerald-700" />
          <span>
            {unidade.municipios
              .map((municipio) => `${municipio.nome} / ${municipio.estado}`)
              .join(" • ") || "Municípios não informados"}
          </span>
        </div>
      </CardContent>
      <CardFooter className="mt-auto justify-center border-border/70 bg-emerald-50/60">
        <Button asChild className="rounded-full px-4">
          <Link href={`/unidades/${String(unidade.id)}`} prefetch={false}>
            Ver detalhes
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
