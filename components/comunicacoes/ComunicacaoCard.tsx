"use client"

import { CalendarDays, UserIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn, formatarData } from "@/lib/utils"
import type { Comunicacao } from "@/types/comunicacao"

type ComunicacaoCardProps = {
  comunicacao: Comunicacao
}

function StatusBadge({ status }: { status: Comunicacao["status"] }) {
  const classes =
    status === "Analisada"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : "border-amber-200 bg-amber-50 text-amber-700"

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-3 py-1 text-[11px] font-semibold",
        classes
      )}
    >
      {status}
    </Badge>
  )
}

function formatarCodigoComunicacao(codigo: number) {
  return `COM-${String(codigo).padStart(4, "0")}`
}

export function ComunicacaoCard({ comunicacao }: ComunicacaoCardProps) {
  return (
    <Card className="rounded-[1.25rem] border-border/70 bg-linear-to-br from-white to-emerald-50/40 shadow-none transition-shadow hover:shadow-[0_18px_50px_rgba(16,185,129,0.08)]">
      <CardHeader className="gap-3 border-b border-border/60 pb-4">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {formatarCodigoComunicacao(comunicacao.codigo)}
          </span>
          <StatusBadge status={comunicacao.status} />
        </div>
        <CardTitle className="text-xl text-foreground">
          {comunicacao.titulo}
        </CardTitle>
        <CardDescription className="line-clamp-4 max-w-4xl leading-6 text-muted-foreground">
          {comunicacao.descricaoResumida}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col flex-nowrap justify-start gap-4 text-sm text-muted-foreground lg:flex-row lg:items-center">
          <span className="flex items-center gap-2">
            <UserIcon className="size-5 text-emerald-700" />
            {comunicacao.emailComunicante}
          </span>
          <span className="flex items-center gap-2">
            <CalendarDays className="size-5 text-emerald-700" />
            Enviado em {formatarData(comunicacao.dataHoraEnvio, true)}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
