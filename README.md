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
| `VITE_APP_URL`         | URL canônica/OG (padrão: GitHub Pages do projeto)    |
| `VITE_BASE_PATH`       | Base do build (GitHub Pages)                         |
| `VITE_PAGE_SIZE`       | Itens por página em Projects                         |
| `VITE_GIT_BRANCH`      | Branch exibida na statusline                         |
| `VITE_PORTFOLIO_VIEW`  | View do site: `portfolio-java` ou `portfolio-python` |

## Integração com o currículo

Os dados **não são commitados**: o repositório é público e contém só o código.
A fonte da verdade é o repositório privado `curriculo`. O pipeline `bun run content`
faz duas coisas:

1. **`sync:content`** baixa `profile.yml` e as views (`cv-java`, `cv-python`,
   `portfolio-java`, `portfolio-python`) — via GitHub API com o secret
   **`CONTENT_TOKEN`** (fine-grained, `Contents: Read` no `curriculo`).
2. **`resolve:content`** aplica a view selecionada por `VITE_PORTFOLIO_VIEW`
   (resolvendo `extends`, a seleção de itens e `overrides`) e grava **apenas** o
   resultado em `src/data/resolved.yml`.

O site só consome views `portfolio-*`; as `cv-*` existem apenas para gerar PDF no
repositório `curriculo`. Uma view de portfólio pode usar `extends: cv-python` e
declarar só as diferenças (textos internos da empresa, por exemplo).

O app importa só o `resolved.yml`. Assim o bundle não carrega os YAMLs crus: a
view Python não leva dados de Java, campos internos (`notes`) não vão para o ar
e o que for escondido por `overrides` não aparece nem no JavaScript.

- **Dev local**: aponte `CONTENT_REPO` para o checkout local e rode:

  ```bash
  CONTENT_REPO=~/Work/curriculo bun run content
  ```

As views aceitam uma seção opcional `overrides` para sobrescrever campos da base:

```yaml
overrides:
  experience:
    admrh:
      scale:
        employees: null # remove o campo
        largest_client: null
```

Objetos fazem merge recursivo, listas comuns substituem e `null` remove (vale para
campos anuláveis). Listas de itens com `id` (ex.: `achievements`, `links`) são
patcheadas por `id` em qualquer profundidade, e `id: null` remove o item. Seções de
lista do topo (`experience`, `projects`, `skills`, ...) também são endereçadas por
`id`; id inexistente é erro.

O workflow de deploy roda em `push`, **schedule diário** e `workflow_dispatch`
(com input `portfolio_view`, que aceita `portfolio-java` ou `portfolio-python`).
Para publicar a visão Python:

```bash
gh workflow run deploy.yml -f portfolio_view=portfolio-python
```

## Dados do perfil

O perfil fica em `src/data/profile.yml` (gitignored) e o site embute apenas o
`src/data/resolved.yml` — sem chamadas à API do GitHub e sem token no navegador.
Para atualizar, edite o `data/profile.yml` no `curriculo` e rode o
`bun run content`.

## Licença

Uso pessoal.
