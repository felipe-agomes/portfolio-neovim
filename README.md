# Portfolio Neovim

[![CI](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/ci.yml/badge.svg)](https://github.com/felipe-agomes/portfolio-neovim/actions/workflows/ci.yml)

Portfólio pessoal com interface inspirada no Neovim: sidebar com árvore de arquivos, tabline, statusline e páginas navegáveis como buffers.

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

| Script                     | Descrição                                  |
| -------------------------- | ------------------------------------------ |
| `bun run dev`              | Servidor de desenvolvimento                |
| `bun run build`            | Typecheck + build de produção              |
| `bun run preview`          | Pré-visualiza o build                      |
| `bun run lint`             | ESLint                                     |
| `bun run typecheck`        | Checagem de tipos (`tsc -b`)               |
| `bun run format`           | Formata com Prettier                       |
| `bun run test`             | Vitest em modo watch                       |
| `bun run test:run`         | Vitest uma vez                             |
| `bun run test:integration` | Testes reais contra a API do GitHub        |
| `bun run coverage`         | Cobertura de testes                        |
| `bun run check`            | format + lint + typecheck + testes + build |

## Estrutura

```
src/
├── app/
│   ├── components/   # Layout, Sidebar, Tabline, Statusline e UI
│   ├── pages/        # About, Projects, Skills, Contact
│   ├── App.tsx
│   └── routes.ts
├── lib/              # Cliente GitHub, perfil e serviços
├── styles/           # Tailwind e fontes
└── test/             # Testes e setup
```

## Licença

Uso pessoal.
