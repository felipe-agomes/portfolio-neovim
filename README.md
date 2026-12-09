# Portfolio Neovim

[![CI](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/ci.yml/badge.svg)](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/ci.yml)
[![Deploy](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/deploy.yml/badge.svg)](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/deploy.yml)

🌐 **No ar:** https://felipe-agomes.github.io/portfolio-neovim/

Portfólio pessoal com interface inspirada no Neovim: sidebar com árvore de arquivos, tabline, statusline e páginas navegáveis como buffers.

## Funcionalidades

- Layout estilo editor: explorer, tabs e statusline com relógio e tipo de arquivo
- Navegação por rotas com carregamento sob demanda (`React.lazy`)
- Páginas About, Experience, Projects, Skills e Contact alimentadas pelo currículo
- Views Java/Python escolhidas por variável de ambiente no build
- Tema Tokyo Night com tokens no Tailwind
- Links sociais gerados a partir do perfil
- Deploy automático no GitHub Pages a cada push em `master`

> 🚧 Em desenvolvimento. A base visual está pronta; os dados reais (projetos, skills e perfil) ainda estão sendo integrados.

## Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router 7](https://reactrouter.com/)
- [Motion](https://motion.dev/) e [Lucide](https://lucide.dev/)
- [Vitest](https://vitest.dev/) + Testing Library

## Requisitos

- [Bun](https://bun.sh/) 1.3+
- Node.js 22 LTS (veja `.nvmrc`)

## Como rodar

```bash
bun install
bun run dev
```

A aplicação sobe em `http://localhost:5173`.

## Scripts

| Script              | Descrição                                  |
| ------------------- | ------------------------------------------ |
| `bun run dev`       | Servidor de desenvolvimento                |
| `bun run build`     | Typecheck + build de produção              |
| `bun run preview`   | Pré-visualiza o build                      |
| `bun run lint`      | ESLint                                     |
| `bun run typecheck` | Checagem de tipos (`tsc -b`)               |
| `bun run format`    | Formata com Prettier                       |
| `bun run test`      | Vitest em modo watch                       |
| `bun run test:run`  | Vitest uma vez                             |
| `bun run coverage`  | Cobertura de testes                        |
| `bun run check`     | format + lint + typecheck + testes + build |

## Estrutura

```
src/
├── components/   # Layout, Sidebar, Tabline, Statusline e UI
├── pages/        # About, Projects, Skills, Contact
├── config/       # env, labels e árvore de navegação
├── data/         # profile.yml + views (cv-java, cv-python, portfolio)
├── lib/          # perfil e utilitários
├── types/        # tipos de domínio, UI e conteúdo
├── styles/       # Tailwind e fontes
├── test/         # Testes e setup
├── App.tsx
├── routes.ts
└── main.tsx

scripts/
└── sync-content.ts   # sincroniza os YAMLs do curriculo
vite/
└── plugins/          # htmlEnv e spaFallback
```

## Variáveis de ambiente

Copie `.env.example` para `.env`. Todas têm valores padrão no código, então o
build funciona sem `.env`:

| Variável               | Descrição                                            |
| ---------------------- | ---------------------------------------------------- |
| `VITE_APP_TITLE`       | Título da página e OG title                          |
| `VITE_APP_DESCRIPTION` | Descrição e OG description                           |
| `VITE_APP_VERSION`     | Versão exibida no About                              |
| `VITE_BASE_PATH`       | Base do build (GitHub Pages)                         |
| `VITE_PAGE_SIZE`       | Itens por página em Projects                         |
| `VITE_GIT_BRANCH`      | Branch exibida na statusline                         |
| `VITE_CV_VIEW`         | Visão do site: `cv-java`, `cv-python` ou `portfolio` |

## Integração com o currículo

Os dados **não são commitados**: o repositório é público e contém só o código.
A fonte da verdade é o repositório privado `curriculo`, e os YAMLs são baixados
na hora do build pelo `bun run sync:content`:

- **Deploy/CI**: busca via GitHub API usando o secret **`CONTENT_TOKEN`**
  (fine-grained, `Contents: Read` no `curriculo`).
- **Dev local**: aponte `CONTENT_REPO` para o checkout local e rode o script
  (sem token):

  ```bash
  CONTENT_REPO=~/Work/curriculo bun run sync:content
  ```

O workflow de deploy roda em `push`, **schedule diário** e `workflow_dispatch`
(com input `cv_view`, que aceita `cv-java`, `cv-python` ou `portfolio`). Para
publicar a visão Python:

```bash
gh workflow run deploy.yml -f cv_view=cv-python
```

## Dados do perfil

O perfil fica em `src/data/profile.yml` (gitignored) e é embutido no build —
sem chamadas à API do GitHub e sem token no navegador. Para atualizar, edite o
`data/profile.yml` no `curriculo` e rode o `sync:content`.

## Licença

Uso pessoal.
