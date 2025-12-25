# 🚀 Guia: Subir Projeto no GitHub

## Passo a Passo Completo

### 1. Verificar se o Git está instalado

Abra o terminal e execute:
```bash
git --version
```

Se não estiver instalado, baixe em: [git-scm.com](https://git-scm.com/)

---

### 2. Configurar Git (se ainda não configurou)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@example.com"
```

---

### 3. Inicializar o Repositório Git

No terminal, navegue até a pasta do projeto:
```bash
cd dev
```

Inicialize o Git:
```bash
git init
```

---

### 4. Adicionar Arquivos ao Git

Adicione todos os arquivos:
```bash
git add .
```

Verifique o que será commitado:
```bash
git status
```

---

### 5. Fazer o Primeiro Commit

```bash
git commit -m "Initial commit: Sistema de cadastro com React, Vite, shadcn/ui e Supabase"
```

---

### 6. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Preencha:
   - **Repository name**: `sistema-cadastro` (ou o nome que preferir)
   - **Description**: "Sistema de cadastro de contatos com React, Vite, shadcn/ui e Supabase"
   - **Visibility**: Escolha **Public** ou **Private**
   - ⚠️ **NÃO** marque "Initialize this repository with a README" (já temos um)
5. Clique em **"Create repository"**

---

### 7. Conectar Repositório Local ao GitHub

Após criar o repositório, o GitHub mostrará instruções. Execute os comandos:

```bash
# Adicionar o repositório remoto (substitua SEU_USUARIO pelo seu username)
git remote add origin https://github.com/SEU_USUARIO/sistema-cadastro.git

# Renomear branch principal para main (se necessário)
git branch -M main

# Enviar código para o GitHub
git push -u origin main
```

**Se pedir autenticação:**
- Use um **Personal Access Token** (não sua senha)
- Para criar: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Permissões: `repo` (todas)

---

### 8. Verificar no GitHub

Acesse seu repositório no GitHub e confirme que todos os arquivos foram enviados.

---

## 🔒 Importante: Segurança

### ⚠️ NUNCA faça commit de:
- Arquivo `.env` (já está no .gitignore)
- Credenciais do Supabase
- Senhas ou tokens

### ✅ O que está protegido:
- `.env` está no `.gitignore`
- `node_modules` está no `.gitignore`
- Arquivos sensíveis não serão commitados

---

## 📝 Comandos Úteis

### Ver status do repositório:
```bash
git status
```

### Adicionar arquivos modificados:
```bash
git add .
```

### Fazer commit:
```bash
git commit -m "Descrição das alterações"
```

### Enviar para o GitHub:
```bash
git push
```

### Atualizar do GitHub:
```bash
git pull
```

### Ver histórico:
```bash
git log
```

---

## 🐛 Troubleshooting

### Erro: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/sistema-cadastro.git
```

### Erro de autenticação
- Use Personal Access Token em vez de senha
- Verifique se o token tem permissão `repo`

### Erro: "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

---

## ✅ Pronto!

Seu projeto está no GitHub! 🎉

Agora você pode:
- Compartilhar o código
- Colaborar com outros desenvolvedores
- Fazer deploy automático
- Versionar seu código

