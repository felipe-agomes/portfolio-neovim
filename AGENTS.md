# AGENTS.md

Portfólio pessoal com interface inspirada no Neovim (React 19 + Vite 7 + Tailwind 4 + React Router 7).

## Ferramentas

- **Somente Bun** (nunca npm/yarn). `packageManager: bun@1.3.10`, Node ≥22.12 (`.nvmrc` = 22).
  Instale com `bun install --frozen-lockfile` no CI.
- `bun run dev` — servidor Vite em `http://localhost:5173`.
- `bun run build` — roda `tsc -b` e depois `vite build` (o typecheck faz parte do build).
- `bun run check` — gate completo antes de merge: `format:check → lint → typecheck → test:run → build`.
- `bun run test` é modo watch; `bun run test:run` roda uma vez. Arquivo único: `bun run test:run src/test/lib/profile.test.ts` (os argumentos vão para o vitest; `-t "nome"` filtra).
- `bun run coverage` roda testes com **limiares de cobertura obrigatórios** (72 stmts / 65 branches / 72 funcs / 75 lines) e é o que o CI roda — código novo precisa manter-se acima.

## Estrutura dos projetos TypeScript

`tsc -b` compila três projetos referenciados:

- `tsconfig.app.json` — `src/**`, mas **exclui `src/test/**`**.
- `tsconfig.test.json` — estende o app, inclui todo `src` (faz o typecheck dos testes).
- `tsconfig.node.json` — `vite.config.ts`, `vite/**/*.ts`, `scripts/**/*.ts`.

`noUncheckedIndexedAccess` está ligado: indexar array/objeto retorna `T | undefined`.

## Dados e fluxo de conteúdo

- O site consome `src/data/resolved.yml` (importado com `?raw`, parseado com js-yaml `JSON_SCHEMA`
  em `src/lib/profile.ts`). Os type guards desse arquivo lançam erro se a estrutura estiver errada —
  então o YAML resolvido deve manter os campos guardados (`person.name`, `career.headline`, arrays de
  experience/projects/skills, `highlightSkills`).
- `VITE_PORTFOLIO_VIEW` (`portfolio-java`|`portfolio-python`, padrão `portfolio-python`) seleciona qual
  view do site guia o conteúdo, mesclada com `profile.yml` via `resolveCv` (src/lib/cv.ts) em um único
  objeto `profile` de nível de módulo. As env vars são apenas de **build** (`import.meta.env.VITE_*`,
  lidas em `src/config/env.ts`); todas têm valor padrão no código, então o build funciona sem `.env`.
- Só views `portfolio-*` alimentam o site; `cv-*` existem para os PDFs do repo `curriculo`. Uma view de
  portfólio pode `extends: cv-python` e declarar apenas as diferenças (o `mergeViews` aplica por cima).
- Os YAMLs de `src/data/` são **gitignored** (não commitados). `bun run content` encadeia
  `sync:content` (baixa do repo privado `felipe-agomes/curriculo` via `CONTENT_REPO`/`CONTENT_TOKEN`;
  `CONTENT_REPO` pode ser um caminho local) e `resolve:content` (aplica a view de `VITE_PORTFOLIO_VIEW`,
  resolve `extends` e grava `src/data/resolved.yml`). Roda no deploy e no CI antes do build.
- O app importa **apenas** `src/data/resolved.yml` (em `src/lib/profile.ts`); os YAMLs crus não vão
  para o bundle. A resolução fica em `src/lib/cv.ts` (`mergeViews` + `resolveCv` + `applyOverrides`),
  usada pelo script `scripts/resolve-content.ts`.
- As views aceitam `overrides` (merge recursivo, listas comuns substituem, `null` remove, listas com
  `id` — inclusive aninhadas como `achievements` — são patcheadas por id). Ids inexistentes são erro.
  O resolvido remove campos internos (`notes`).

## Convenções que diferem do padrão

- **Prettier usa aspas duplas** (`singleQuote: false`), `trailingComma: all`, `printWidth: 100`.
- ESLint (com type-check) exige: `explicit-function-return-type` (anotar toda função),
  `consistent-type-imports` (`import type { ... }`), `naming-convention` (type-likes em PascalCase),
  `no-floating-promises` / `no-misused-promises`.
- Husky: `pre-commit` roda `lint-staged` (prettier + eslint --fix); `commit-msg` roda commitlint —
  **commits devem seguir Conventional Commits**.
- Textos de UI, nomes de teste e comentários são em **português (pt-BR)**.
- Tailwind 4 via `@tailwindcss/vite`; os tokens de tema são CSS vars em `src/styles/tailwind.css`
  `@theme` (ex. `text-accent`, `bg-panel`). Não existe `tailwind.config.*`.

## Arquitetura

- Entrada: `src/main.tsx` → `src/App.tsx` → `src/routes.ts` (`createBrowserRouter`). As páginas são
  carregadas com `React.lazy`; `src/components/Layout.tsx` é o shell (sidebar/tabline/statusline).
- O basename do router vem de `import.meta.env.BASE_URL`; `VITE_BASE_PATH` usa `/portfolio-neovim/`
  por padrão para o GitHub Pages (em dev usa `/`).
- A árvore de arquivos da sidebar e as rotas ficam em `src/config/navigation.ts` e `src/config/paths.ts`.
- Plugins Vite customizados em `vite/plugins/`: `htmlEnv` substitui os tokens `%APP_TITLE%`/`%APP_DESCRIPTION%`
  no `index.html`; `spaFallback` copia `index.html → 404.html` no build (SPA no Pages).

## CI / deploy

- A branch padrão é **`master`**. O CI roda em push na master + PRs. O deploy (GitHub Pages) roda em push
  na master, agendado diariamente e em `workflow_dispatch` com input `portfolio_view`.
- Para publicar a visão Python: `gh workflow run deploy.yml -f portfolio_view=portfolio-python`.
