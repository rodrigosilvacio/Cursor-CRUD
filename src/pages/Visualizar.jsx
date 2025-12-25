import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Visualizar({ cadastros, onVoltar, carregando = false, onRecarregar }) {
  useEffect(() => {
    if (onRecarregar) {
      onRecarregar()
    }
  }, [])

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-4">
      <div className="container mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Visualizar Cadastros</h2>
            <p className="text-muted-foreground mt-2">
              {carregando ? "Carregando..." : `Total de ${cadastros.length} cadastro${cadastros.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <div className="flex gap-2">
            {onRecarregar && (
              <Button onClick={onRecarregar} variant="outline" disabled={carregando}>
                {carregando ? "Carregando..." : "Atualizar"}
              </Button>
            )}
            <Button onClick={onVoltar} variant="outline">
              Voltar
            </Button>
          </div>
        </div>

        {carregando ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground text-lg">Carregando cadastros...</p>
            </CardContent>
          </Card>
        ) : cadastros.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground text-lg">
                Nenhum cadastro encontrado. Cadastre um novo contato para visualizar aqui.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {cadastros.map((cadastro) => (
              <Card key={cadastro.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-[hsl(var(--primary))]">{cadastro.nome}</CardTitle>
                  <CardDescription>ID: {cadastro.id}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Telefone:</p>
                    <p className="text-foreground">{cadastro.telefone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Data de Cadastro:</p>
                    <p className="text-foreground text-sm">{cadastro.data}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

