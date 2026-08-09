# Configuração para GitHub Pages

## Problema Identificado

O projeto estava configurado para **Vercel** (arquivo `vercel.json`), mas você estava tentando usar **GitHub Pages**. Essas plataformas têm configurações diferentes para Single Page Applications (SPA).

O erro que você via era:
```
Refused to apply style from 'http://127.0.0.1:5500/assets/index-r2-DoT6KwMR.css' 
because its MIME type ('text/html') is not a supported stylesheet
```

Isso ocorria porque o GitHub Pages não estava redirecionando corretamente as rotas para `index.html`, fazendo com que o CSS fosse servido como HTML.

## Solução Aplicada

### 1. **Arquivo `.nojekyll` (CRÍTICO)**

Criamos um arquivo vazio `.nojekyll` na raiz do projeto. Este arquivo desabilita o Jekyll (processador padrão do GitHub Pages), permitindo que os arquivos estáticos sejam servidos corretamente sem processamento adicional.

**Por que é importante:** Sem este arquivo, o GitHub Pages tenta processar os arquivos com Jekyll, o que pode causar problemas com MIME types e caminhos de arquivos.

### 2. **Arquivo `404.html` (JÁ EXISTE)**

O arquivo `404.html` já está configurado corretamente no seu projeto. Ele contém um script que redireciona automaticamente todas as rotas não encontradas para `index.html`, permitindo que a SPA funcione corretamente.

### 3. **Estrutura de Arquivos**

Todos os arquivos estáticos estão na pasta `assets/`, que é referenciada corretamente no `index.html`:

```html
<link rel="stylesheet" crossorigin href="assets/index-r2-DoT6KwMR.css">
<link rel="stylesheet" crossorigin href="assets/vendor_modules-r2-9b7WOkhW.css">
```

## Como Fazer Upload para GitHub Pages

### Passo 1: Criar um Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em **"New repository"**
3. Nomeie o repositório como `seu-usuario.github.io` (substitua `seu-usuario` pelo seu usuário do GitHub)
4. Deixe como **Public**
5. Clique em **"Create repository"**

### Passo 2: Fazer Upload dos Arquivos

#### Opção A: Usando Git (Recomendado)

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/seu-usuario.github.io.git
cd seu-usuario.github.io

# Copie todos os arquivos do projeto_github_pages_fixed para esta pasta
# (incluindo .nojekyll, index.html, 404.html, assets, etc.)

# Adicione os arquivos ao Git
git add .

# Faça commit
git commit -m "Deploy do projeto para GitHub Pages"

# Faça push
git push origin main
```

#### Opção B: Usando a Interface do GitHub

1. Abra o repositório no GitHub
2. Clique em **"Add file"** → **"Upload files"**
3. Arraste todos os arquivos do projeto (incluindo `.nojekyll`)
4. Clique em **"Commit changes"**

### Passo 3: Ativar GitHub Pages

1. Vá para **Settings** do repositório
2. Procure por **"Pages"** na barra lateral esquerda
3. Em **"Source"**, selecione **"Deploy from a branch"**
4. Selecione a branch **"main"** e pasta **"/ (root)"**
5. Clique em **"Save"**

### Passo 4: Verificar se Está Funcionando

1. Aguarde alguns minutos (GitHub Pages pode levar até 5 minutos para fazer deploy)
2. Acesse `https://seu-usuario.github.io` no navegador
3. Abra o **Console do Navegador** (F12 → Console) para verificar se há erros

## Checklist de Verificação

- ✅ Arquivo `.nojekyll` presente na raiz
- ✅ Arquivo `404.html` presente na raiz
- ✅ Arquivo `index.html` presente na raiz
- ✅ Pasta `assets/` com todos os arquivos CSS e JS
- ✅ Repositório configurado como `seu-usuario.github.io`
- ✅ GitHub Pages ativado nas Settings

## Solução de Problemas

### Problema: Ainda vejo a tela azul

**Solução 1:** Limpe o cache do navegador
- Pressione `Ctrl + Shift + Delete` (Windows) ou `Cmd + Shift + Delete` (Mac)
- Limpe o cache e cookies
- Recarregue a página

**Solução 2:** Verifique se o `.nojekyll` foi enviado
- Acesse `https://seu-usuario.github.io/.nojekyll` no navegador
- Se receber erro 404, o arquivo não foi enviado corretamente

**Solução 3:** Verifique o Console do Navegador
- Pressione F12 → Console
- Procure por erros de CORS ou 404
- Se houver erro de MIME type, o `.nojekyll` não está funcionando

### Problema: Erro 404 ao acessar subrotas

**Solução:** Verifique se o `404.html` está na raiz e se contém o script de redirecionamento SPA

### Problema: Arquivos CSS/JS não carregam

**Solução:** Verifique se os caminhos no `index.html` são relativos (começam com `assets/` e não com `/assets/`)

## Referências

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Deploying a React App to GitHub Pages](https://create-react-app.dev/docs/deployment/#github-pages)
- [Single Page Applications on GitHub Pages](https://spa-github-pages.firebaseapp.com/)

---

**Versão:** 1.0  
**Data:** 03 de Agosto de 2026  
**Status:** Pronto para Deploy
