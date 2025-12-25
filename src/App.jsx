import { useState, useEffect } from "react"
import { Menu } from "./components/Menu"
import { Cadastro } from "./pages/Cadastro"
import { Visualizar } from "./pages/Visualizar"
import { Encerrar } from "./pages/Encerrar"
import { buscarCadastros, criarCadastro } from "./services/cadastroService"

function App() {
  const [paginaAtual, setPaginaAtual] = useState("cadastrar")
  const [cadastros, setCadastros] = useState([])
  const [carregando, setCarregando] = useState(true)

  // Carregar cadastros do Supabase ao montar o componente
  useEffect(() => {
    carregarCadastros()
  }, [])

  async function carregarCadastros() {
    setCarregando(true)
    const { data, error } = await buscarCadastros()
    
    if (error) {
      console.error("Erro ao carregar cadastros:", error)
      // Em caso de erro, continua com array vazio
      setCadastros([])
    } else {
      // Formatar dados do Supabase para o formato esperado
      const cadastrosFormatados = data.map(cadastro => ({
        id: cadastro.id,
        nome: cadastro.nome,
        telefone: cadastro.telefone,
        data: new Date(cadastro.created_at).toLocaleString("pt-BR"),
        created_at: cadastro.created_at
      }))
      setCadastros(cadastrosFormatados)
    }
    setCarregando(false)
  }

  function handleMudarPagina(pagina) {
    setPaginaAtual(pagina)
    // Recarregar cadastros ao mudar para visualizar
    if (pagina === "visualizar") {
      carregarCadastros()
    }
  }

  async function handleAdicionarCadastro(novoCadastro) {
    // Salvar no Supabase
    const { data, error } = await criarCadastro({
      nome: novoCadastro.nome,
      telefone: novoCadastro.telefone,
    })

    if (error) {
      console.error("Erro ao criar cadastro:", error)
      alert("Erro ao salvar cadastro. Verifique o console para mais detalhes.")
      return
    }

    // Adicionar à lista local
    const cadastroFormatado = {
      id: data.id,
      nome: data.nome,
      telefone: data.telefone,
      data: new Date(data.created_at).toLocaleString("pt-BR"),
      created_at: data.created_at
    }
    
    setCadastros([cadastroFormatado, ...cadastros])
  }

  function handleEncerrar() {
    if (window.confirm("Tem certeza que deseja encerrar o sistema?")) {
      window.close()
      // Se window.close() não funcionar (alguns navegadores bloqueiam), apenas mostra mensagem
      alert("Sistema encerrado. Você pode fechar esta aba manualmente.")
    }
  }

  function renderizarPagina() {
    try {
      switch (paginaAtual) {
        case "cadastrar":
          return (
            <Cadastro
              cadastros={cadastros}
              onAdicionarCadastro={handleAdicionarCadastro}
              carregando={carregando}
            />
          )
        case "visualizar":
          return (
            <Visualizar
              cadastros={cadastros}
              onVoltar={() => handleMudarPagina("cadastrar")}
              carregando={carregando}
              onRecarregar={carregarCadastros}
            />
          )
        case "encerrar":
          return (
            <Encerrar
              onConfirmar={handleEncerrar}
              onCancelar={() => handleMudarPagina("cadastrar")}
            />
          )
        default:
          return (
            <Cadastro
              cadastros={cadastros}
              onAdicionarCadastro={handleAdicionarCadastro}
              carregando={carregando}
            />
          )
      }
    } catch (error) {
      console.error("Erro ao renderizar página:", error)
      return (
        <div className="p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Erro ao carregar página</h1>
          <p className="text-muted-foreground">{error.message}</p>
        </div>
      )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Menu paginaAtual={paginaAtual} onMudarPagina={handleMudarPagina} />
      {renderizarPagina()}
    </div>
  )
}

export default App
