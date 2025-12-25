# 🚀 Comandos para Subir no GitHub

Execute estes comandos na ordem:

## 1. Verificar Status
```bash
cd dev
git status
```

## 2. Adicionar Arquivos
```bash
git add .
```

## 3. Fazer Primeiro Commit
```bash
git commit -m "Initial commit: Sistema de cadastro com React, Vite, shadcn/ui e Supabase"
```

## 4. Criar Repositório no GitHub
1. Acesse: https://github.com/new
2. Nome: `sistema-cadastro` (ou outro nome)
3. Descrição: "Sistema de cadastro de contatos"
4. Escolha: Public ou Private
5. ⚠️ **NÃO** marque "Add a README file"
6. Clique em "Create repository"

## 5. Conectar e Enviar
```bash
# Substitua SEU_USUARIO pelo seu username do GitHub
git remote add origin https://github.com/SEU_USUARIO/sistema-cadastro.git

git branch -M main

git push -u origin main
```

## ✅ Pronto!

Seu código está no GitHub!

---

**Dica:** Se pedir autenticação, use um Personal Access Token (não sua senha).

Para criar token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token

