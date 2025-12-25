# 🚀 Guia Rápido - Supabase Setup

## Passos Rápidos

### 1. Criar Projeto no Supabase
1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Clique em **"New Project"**
3. Preencha: Nome, Senha do DB, Região
4. Aguarde a criação (2-3 minutos)

### 2. Obter Credenciais
1. No dashboard: **Settings** → **API**
2. Copie:
   - **Project URL** (ex: `https://xxxxx.supabase.co`)
   - **anon public key** (chave longa)

### 3. Configurar .env
1. Crie o arquivo `.env` na pasta `dev/`
2. Adicione:
   ```
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-aqui
   ```

### 4. Criar Tabela
1. No Supabase: **SQL Editor** → **New query**
2. Cole o SQL do arquivo `SUPABASE_SETUP.md` (seção 5)
3. Execute (Ctrl+Enter)

### 5. Testar
1. Reinicie o servidor: `npm run dev`
2. Abra a aplicação
3. Tente cadastrar um contato

## ✅ Pronto!

Agora seus cadastros são salvos no Supabase e persistem entre sessões.

Para mais detalhes, veja `SUPABASE_SETUP.md`

