import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Menu({ paginaAtual, onMudarPagina }) {
  const menuItems = [
    { id: "cadastrar", label: "Cadastrar" },
    { id: "visualizar", label: "Visualizar" },
    { id: "encerrar", label: "Encerrar" },
  ]

  return (
    <nav className="bg-[hsl(var(--sidebar-bg))] text-[hsl(var(--sidebar-fg))] shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Sistema de Cadastro</h1>
          <div className="flex gap-2">
            {menuItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => onMudarPagina(item.id)}
                variant={paginaAtual === item.id ? "default" : "outline"}
                className={cn(
                  "transition-all duration-200",
                  paginaAtual === item.id
                    ? "bg-[hsl(var(--sidebar-primary))] text-white hover:bg-[hsl(var(--sidebar-primary))]/90"
                    : "bg-transparent border-[hsl(var(--sidebar-primary))] text-[hsl(var(--sidebar-fg))] hover:bg-[hsl(var(--sidebar-accent))]"
                )}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

