"use client"

import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ComunicacaoForm } from "@/components/comunicacoes/ComunicacaoForm"

type NovaComunicacaoDialogProps = {
  aberto: boolean
  onAbertoChange: (aberto: boolean) => void
  unidadeId: string
  unidadeNome: string
}

export function NovaComunicacaoDialog({
  aberto,
  onAbertoChange,
  unidadeId,
  unidadeNome,
}: NovaComunicacaoDialogProps) {
  return (
    <Dialog open={aberto} onOpenChange={onAbertoChange} modal>
      <DialogContent
        showCloseButton={false}
        onEscapeKeyDown={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
        className="max-h-[90vh] overflow-y-auto rounded-2xl border-border/70 sm:max-w-3xl"
      >
        <DialogHeader className="space-y-3 border-b-2">
          <Badge
            variant="outline"
            className="w-fit rounded-full border-emerald-200 bg-emerald-50 text-emerald-700"
          >
            Nova comunicação
          </Badge>
          <DialogTitle className="font-heading text-3xl tracking-tight">
            {unidadeNome}
          </DialogTitle>
          <DialogDescription className="sr-only text-base leading-7"></DialogDescription>
        </DialogHeader>

        <ComunicacaoForm
          unidadeId={unidadeId}
          unidadeNome={unidadeNome}
          onCancelar={() => onAbertoChange(false)}
          onSucesso={() => onAbertoChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
