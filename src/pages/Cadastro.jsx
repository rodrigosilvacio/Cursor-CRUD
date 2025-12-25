import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const formSchema = z.object({
  nome: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  telefone: z.string().min(10, {
    message: "O telefone deve ter pelo menos 10 dígitos.",
  }).regex(/^[\d\s\(\)\-\+]+$/, {
    message: "Formato de telefone inválido.",
  }),
})

export function Cadastro({ cadastros = [], onAdicionarCadastro, carregando = false }) {
  const [mensagem, setMensagem] = useState("")
  const [salvando, setSalvando] = useState(false)

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      telefone: "",
    },
  })

  async function onSubmit(values) {
    setSalvando(true)
    setMensagem("")
    
    const novoCadastro = {
      nome: values.nome,
      telefone: values.telefone,
    }
    
    try {
      if (onAdicionarCadastro) {
        await onAdicionarCadastro(novoCadastro)
        setMensagem(`Cadastro realizado com sucesso! Nome: ${values.nome}, Telefone: ${values.telefone}`)
        form.reset()
        
        setTimeout(() => {
          setMensagem("")
        }, 5000)
      }
    } catch (error) {
      setMensagem(`Erro ao salvar cadastro: ${error.message}`)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Cadastro de Contato</CardTitle>
            <CardDescription>
              Preencha os dados abaixo para cadastrar um novo contato
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Digite seu nome completo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="telefone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="(00) 00000-0000" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {mensagem && (
                  <div className="p-3 rounded-md bg-[hsl(var(--success-light))]/20 text-[hsl(var(--success))] border border-[hsl(var(--success))]/30 text-sm">
                    {mensagem}
                  </div>
                )}
                <Button type="submit" className="w-full" disabled={salvando}>
                  {salvando ? "Salvando..." : "Cadastrar"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {cadastros.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Cadastros Realizados</CardTitle>
              <CardDescription>
                Lista de contatos cadastrados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cadastros.map((cadastro) => (
                  <div
                    key={cadastro.id}
                    className="p-4 border rounded-lg bg-card"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{cadastro.nome}</p>
                        <p className="text-sm text-muted-foreground">
                          {cadastro.telefone}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Cadastrado em: {cadastro.data}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

