export function Footer() {
  const date = new Date()
  return (
    <footer className="fixed inset-x-0 bottom-0 z-10 border-t border-border/70 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-5 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p className="text-xs text-muted-foreground">
          &copy; {date.getFullYear()} Instituto do Meio Ambiente de Santa
          Catarina. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
