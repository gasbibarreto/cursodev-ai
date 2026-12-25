# AGENTS.md

## Visão geral do projeto

Este repositório (`cursodev-ai`) é a implementação do [TabNews](https://www.tabnews.com.br) utilizando agentes de IA, construída com **Next.js 16.2.12** (App Router) e **React 19**.

Atualmente, a aplicação exibe uma página inicial **"Em construção"** anunciando a reconstrução do TabNews, com contador em tempo real do total de conteúdos publicados (obtido da API pública do TabNews a cada acesso no servidor) e uma animação de confetes na abertura. Ainda não há backend próprio nem banco de dados.

## Stack e convenções

- **Framework:** Next.js `16.2.12` (App Router + Turbopack padrão, sem `next.config` customizado).
- **UI:** React `19.3.1` em **JavaScript** (sem TypeScript, mantendo o mínimo de código e dependências) e `react-confetti` (`^6.4.0`) para a animação de confetes.
- **Arquitetura App Router:**
  - Server Components por padrão (`app/layout.js` e `app/page.js`).
  - Renderização dinâmica na rota `/` (`export const dynamic = "force-dynamic"`), com chamada `fetch` server-side sem cache (`cache: "no-store"`) e timeout de 8 segundos (`AbortSignal.timeout(8000)`).
  - Fronteira de Client Component (`"use client"`) isolada em `app/confetti-burst.js`.
- **Fontes:** `Plus_Jakarta_Sans` e `Fraunces` carregadas via `next/font/google` como variáveis CSS (`--font-sans` e `--font-serif`).
- **Estilização:** CSS puro e responsivo em `app/globals.css` utilizando custom properties (`:root`).
- **Lint:** ESLint (`^9.39.5`) com Flat Config (`eslint.config.mjs`), preset oficial `eslint-config-next/core-web-vitals` (`^16.2.12`) e `eslint-config-prettier/flat` (`^10.2.0`) para evitar conflitos com o Prettier, executado via CLI do ESLint.
- **Formatação:** Prettier (`^3.10.3`) com configuração padrão em `.prettierrc` e exclusões em `.prettierignore`.
- **Idioma da interface:** Português do Brasil (`lang="pt-BR"`).

## Funcionalidades

- **Página "Em construção":** card centralizado com indicador de status do TabNews, título, texto de apresentação e botão com link externo para o TabNews oficial (`https://www.tabnews.com.br`).
- **Contador de conteúdos em tempo real:** consulta a API pública do TabNews (`https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new`) a cada acesso no servidor, extrai o cabeçalho `x-pagination-total-rows` e formata o valor em `pt-BR` via `Intl.NumberFormat`. Em caso de falha, timeout ou resposta inválida, exibe o fallback _"Indisponível no momento"_.
- **Animação de confetes:** `ConfettiBurst` renderiza uma explosão única de 240 confetes (`recycle={false}`) adaptada às dimensões da janela (`resize`) e se desmonta automaticamente ao término (`onConfettiComplete`).

## Estrutura de arquivos

- `package.json`: define as dependências (`next`, `react`, `react-confetti`, `react-dom`), `devDependencies` (`eslint`, `eslint-config-next`, `eslint-config-prettier`, `prettier`) e os scripts `dev`, `build`, `start`, `lint`, `format` e `format:check`.
- `eslint.config.mjs`: configuração Flat Config do ESLint com `eslint-config-next/core-web-vitals`, `eslint-config-prettier/flat` e `globalIgnores` padrão do Next.js.
- `.prettierrc` / `.prettierignore`: configuração padrão do Prettier e lista de arquivos/diretórios ignorados na formatação (`.next`, `out`, `build`, `node_modules`, lockfiles e `.agents`).
- `app/layout.js`: Root Layout (Server Component) com `metadata` (_"Em construção — Reconstruindo o TabNews"_) e configuração das fontes via `next/font/google`.
- `app/page.js`: página inicial (Server Component dinâmico com `force-dynamic`) que busca o total de conteúdos na API pública do TabNews e renderiza a interface "Em construção" com `ConfettiBurst`.
- `app/confetti-burst.js`: Client Component (`"use client"`) responsável pela animação de confetes com `react-confetti` e acompanhamento do viewport.
- `app/globals.css`: estilos globais, tokens de cor/tipografia (`:root`), layout do card/métrica/botão e responsividade.
- `.gitignore`: ignora `node_modules/`, `.next/`, `out/`, `.env*.local`, `npm-debug.log*` e `.DS_Store`.
- `AGENTS.md` / `GEMINI.md`: documentação do projeto para agentes (`GEMINI.md` referencia `@./AGENTS.md`).
- `README.md`: descrição do repositório.

## Comandos

```bash
npm run dev          # Inicia o servidor de desenvolvimento (http://localhost:3000)
npm run build        # Gera o build de produção (rota / dinâmica sob demanda; requer rede para Google Fonts)
npm run start        # Executa o build de produção
npm run lint         # Executa o ESLint em todo o projeto (`eslint .`)
npm run format       # Formata os arquivos do projeto com o Prettier
npm run format:check # Verifica se todos os arquivos seguem a formatação do Prettier
```
