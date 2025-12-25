# 📋 Sistema de Cadastro

Sistema de cadastro de contatos desenvolvido com React, Vite, shadcn/ui e Supabase.

## ✨ Funcionalidades

- ✅ Cadastro de contatos (nome e telefone)
- ✅ Visualização de cadastros
- ✅ Validação de formulários
- ✅ Interface moderna com shadcn/ui
- ✅ Backend com Supabase
- ✅ Design System Nitro aplicado

## 🛠️ Tecnologias

- **React** - Biblioteca JavaScript
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **shadcn/ui** - Componentes UI
- **Supabase** - Backend como serviço (BaaS)
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas

## 📋 Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn
- Conta no Supabase (gratuita)

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/SEU_USUARIO/sistema-cadastro.git
cd sistema-cadastro
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas credenciais do Supabase:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-aqui
```

5. Configure o banco de dados no Supabase:
   - Veja o guia completo em `SUPABASE_SETUP.md`
   - Execute o SQL fornecido no SQL Editor do Supabase

## 🎯 Como Usar

### Desenvolvimento

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### Build de Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
dev/
├── src/
│   ├── components/      # Componentes React
│   │   ├── ui/         # Componentes shadcn/ui
│   │   └── Menu.jsx    # Menu de navegação
│   ├── lib/            # Utilitários
│   │   ├── supabase.js # Configuração Supabase
│   │   └── utils.js    # Funções utilitárias
│   ├── pages/          # Páginas da aplicação
│   │   ├── Cadastro.jsx
│   │   ├── Visualizar.jsx
│   │   └── Encerrar.jsx
│   ├── services/       # Serviços/API
│   │   └── cadastroService.js
│   ├── App.jsx         # Componente principal
│   └── main.jsx        # Entry point
├── .env                # Variáveis de ambiente (não commitado)
├── .env.example        # Exemplo de variáveis
└── README.md           # Este arquivo
```

## 📚 Documentação

- [Guia de Setup do Supabase](./SUPABASE_SETUP.md) - Configuração completa do backend
- [Guia Rápido Supabase](./QUICK_START.md) - Setup rápido em 5 passos
- [Guia GitHub](./GITHUB_SETUP.md) - Como subir o projeto no GitHub

## 🎨 Design System

O projeto utiliza o Design System Nitro com:
- Paleta de cores personalizada (Azul Pantone)
- Componentes acessíveis
- Dark mode ready
- Animações suaves

## 🔒 Segurança

- ⚠️ **NUNCA** commite o arquivo `.env`
- Use variáveis de ambiente para credenciais
- Configure Row Level Security (RLS) no Supabase para produção

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview da build
- `npm run lint` - Executa o linter

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👤 Autor

Seu Nome - [@seu-usuario](https://github.com/seu-usuario)

## 🙏 Agradecimentos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Supabase](https://supabase.com/) - Backend
- [Vite](https://vitejs.dev/) - Build tool
