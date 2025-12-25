# Guia de Configuração do Supabase

Este guia vai te ajudar a configurar o Supabase como backend da aplicação.

## 📋 Passo a Passo

### 1. Criar Conta no Supabase

1. Acesse [https://supabase.com](https://supabase.com)
2. Clique em **"Start your project"** ou **"Sign Up"**
3. Crie uma conta (pode usar GitHub, Google, ou email)
4. Faça login na sua conta

### 2. Criar um Novo Projeto

1. No dashboard do Supabase, clique em **"New Project"**
2. Preencha os dados:
   - **Name**: Nome do seu projeto (ex: "sistema-cadastro")
   - **Database Password**: Escolha uma senha forte (anote ela!)
   - **Region**: Escolha a região mais próxima (ex: South America - São Paulo)
   - **Pricing Plan**: Escolha **Free** para começar
3. Clique em **"Create new project"**
4. Aguarde alguns minutos enquanto o projeto é criado

### 3. Obter as Credenciais

1. No dashboard do projeto, vá em **Settings** (ícone de engrenagem) no menu lateral
2. Clique em **API** no submenu
3. Você verá duas informações importantes:
   - **Project URL**: Copie este valor
   - **anon public key**: Copie este valor (é a chave pública anônima)

### 4. Configurar Variáveis de Ambiente

1. No projeto, copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Abra o arquivo `.env` e preencha com suas credenciais:
   ```
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
   ```

   ⚠️ **IMPORTANTE**: Substitua pelos valores reais do seu projeto!

### 5. Criar a Tabela no Banco de Dados

1. No dashboard do Supabase, vá em **SQL Editor** no menu lateral
2. Clique em **"New query"**
3. Cole o seguinte SQL:

```sql
-- Criar tabela de cadastros
CREATE TABLE IF NOT EXISTS cadastros (
  id BIGSERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Criar índice para melhorar performance
CREATE INDEX IF NOT EXISTS idx_cadastros_created_at ON cadastros(created_at);

-- Habilitar Row Level Security (RLS)
ALTER TABLE cadastros ENABLE ROW LEVEL SECURITY;

-- Criar política para permitir leitura pública (ajuste conforme necessário)
CREATE POLICY "Permitir leitura pública" ON cadastros
  FOR SELECT USING (true);

-- Criar política para permitir inserção pública (ajuste conforme necessário)
CREATE POLICY "Permitir inserção pública" ON cadastros
  FOR INSERT WITH CHECK (true);

-- Criar política para permitir atualização pública (ajuste conforme necessário)
CREATE POLICY "Permitir atualização pública" ON cadastros
  FOR UPDATE USING (true);

-- Criar política para permitir deleção pública (ajuste conforme necessário)
CREATE POLICY "Permitir deleção pública" ON cadastros
  FOR DELETE USING (true);
```

4. Clique em **"Run"** ou pressione `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)
5. Você deve ver a mensagem de sucesso

### 6. Verificar a Tabela

1. No dashboard, vá em **Table Editor** no menu lateral
2. Você deve ver a tabela `cadastros` criada
3. Você pode adicionar dados de teste manualmente se quiser

### 7. Testar a Conexão

1. Certifique-se de que o servidor de desenvolvimento está rodando:
   ```bash
   npm run dev
   ```

2. Abra o console do navegador (F12)
3. A aplicação deve conectar ao Supabase sem erros

## 🔒 Segurança (Opcional - Para Produção)

Para produção, você pode ajustar as políticas de segurança:

1. Vá em **Authentication** > **Policies** no dashboard
2. Ajuste as políticas conforme sua necessidade de segurança
3. Considere adicionar autenticação de usuários

## 📚 Recursos Úteis

- [Documentação do Supabase](https://supabase.com/docs)
- [Guia de Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [API Reference](https://supabase.com/docs/reference/javascript/introduction)

## 🐛 Troubleshooting

### Erro: "Missing Supabase environment variables"
- Verifique se o arquivo `.env` existe e está preenchido corretamente
- Certifique-se de que as variáveis começam com `VITE_`
- Reinicie o servidor de desenvolvimento após criar/editar o `.env`

### Erro: "relation does not exist"
- Verifique se executou o SQL para criar a tabela
- Confirme que o nome da tabela está correto (deve ser `cadastros`)

### Erro de CORS ou conexão
- Verifique se a URL do projeto está correta
- Confirme que a chave anon está correta
- Verifique se o projeto está ativo no dashboard do Supabase

