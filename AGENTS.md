# AGENTS.md

## Visão geral do projeto

Este repositório (`cursodev-ai`) contém uma aplicação web de **Quiz Cultural** construída com **Next.js 16.2.12** (App Router) e **React 19**. A aplicação roda inteiramente de forma estática/client-side no navegador, sem backend ou banco de dados.

> **Observação:** o `README.md` descreve o repositório como *"Implementação do https://www.tabnews.com.br utilizando agentes de IA"* (contexto inicial do repositório), mas o código atualmente implementado é o aplicativo de Quiz Cultural descrito abaixo.

## Stack e convenções

- **Framework:** Next.js `16.2.12` (App Router + Turbopack padrão, sem `next.config` customizado).
- **UI:** React `19.3.1` em **JavaScript** (sem TypeScript, mantendo o mínimo de código e dependências).
- **Arquitetura App Router:**
  - Server Components por padrão (`app/layout.js` e `app/page.js`).
  - Fronteira de Client Component (`"use client"`) isolada em `app/quiz.js`.
- **Fontes:** `Plus_Jakarta_Sans` e `Fraunces` carregadas via `next/font/google` como variáveis CSS (`--font-sans` e `--font-serif`).
- **Estilização:** CSS puro e responsivo em `app/globals.css` utilizando custom properties (`:root`).
- **Idioma da interface:** Português do Brasil (`lang="pt-BR"`).

## Funcionalidades

- **10 perguntas** de múltipla escolha divididas em 4 temas:
  - Música (Indie, Pop & Rock)
  - História do Brasil
  - História Geral
  - Conhecimentos Gerais
- **Fluxo em 3 telas:**
  1. **Introdução:** apresentação dos temas, regras e botão para iniciar.
  2. **Quiz:** exibição de uma pergunta por vez, barra de progresso, animações de transição, seleção sem spoiler imediato e atalhos de teclado (`A`–`D` ou `1`–`4`).
  3. **Resultado final:** contagem de acertos e erros, percentual de aproveitamento, mensagem dinâmica de desempenho, resumo por tema e gabarito completo com explicações e filtros (*Todas*, *Acertos* e *Erros*).

## Estrutura de arquivos

- `package.json`: define apenas 3 dependências (`next`, `react`, `react-dom`) e os scripts `dev`, `build` e `start`.
- `app/layout.js`: Root Layout (Server Component) com `metadata` e configuração das fontes via `next/font/google`.
- `app/page.js`: página inicial (Server Component) que renderiza o componente `Quiz`.
- `app/quiz.js`: Client Component (`"use client"`) com o banco estático de questões (`QUESTIONS`) e toda a lógica interativa do quiz.
- `app/globals.css`: estilos globais, tokens de cor/tipografia e responsividade.
- `.gitignore`: ignora `node_modules/`, `.next/`, `out/`, `.env*.local`, logs do npm e `.DS_Store`.
- `README.md`: descrição inicial do repositório.

## Comandos

```bash
npm run dev    # Inicia o servidor de desenvolvimento (http://localhost:3000)
npm run build  # Gera o build de produção (rota / pré-renderizada como estática)
npm run start  # Executa o build de produção
```
