import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Encerrar({ onConfirmar, onCancelar }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="text-2xl">Encerrar Sistema</CardTitle>
          <CardDescription>
            Tem certeza que deseja encerrar o sistema?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Ao encerrar, você será redirecionado. Esta ação não pode ser desfeita.
          </p>
          <div className="flex gap-3">
            <Button
              onClick={onConfirmar}
              variant="destructive"
              className="flex-1"
            >
              Sim, Encerrar
            </Button>
            <Button
              onClick={onCancelar}
              variant="outline"
              className="flex-1"
            >
              Cancelar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

