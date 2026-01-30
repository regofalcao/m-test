# GitHub Repositories Explorer

Aplicação para explorar repositórios públicos do GitHub. Foi desenvolvida como teste técnico para a vaga de React Developer.

## Como rodar

Requisitos: Node.js 18+ e npm (ou yarn/pnpm).

```bash
npm install
npm run dev
```

Acesse http://localhost:3000 no navegador.

Para build de produção: `npm run build` e depois `npm run start`. Para lint: `npm run lint`.

## Como foi construído

Stack: Next.js 16 (App Router), React 19, TypeScript, TailwindCSS 4. Estado global com Zustand; dados da API com TanStack Query e Axios.

A pasta `app` tem o layout, a página principal e a rota dinâmica de detalhes (`/repos/[owner]/[repo]`). Os componentes ficam em `components` (UI reutilizável, cards de repositório, busca, filtros, perfil). A chamada à API do GitHub e os hooks de dados estão em `lib` (api, hooks, providers, utils). O store Zustand fica em `store`; os tipos da API em `types`. O projeto segue padrões de código em TypeScript (tipagem, early returns, imutabilidade). Durante o desenvolvimento foram considerados conceitos como SOLID (cliente de API com responsabilidade única; hooks focados), KISS (evitando lógica desnecessária), YAGNI (evitando features não usadas) e DRY (filtros e formatação centralizados em hooks/utils).

## Melhorias possíveis

Sugestões de evolução, tendo em conta SOLID, KISS, YAGNI e DRY:

**Estrutura e padrões**

- Extrair a lógica derivada da página principal (displayRepositories, isLoading, error, emptyMessage) para um hook (ex.: `useRepositoryViewState`) para reduzir complexidade da página e respeitar responsabilidade única.
- Unificar o tipo de filtros: hoje `FilterState` no store e o parâmetro de `useFilteredRepositories` estão duplicados; usar um único tipo em `types` e reutilizar (DRY).
- Se o cliente da API for testado ou trocado no futuro, introduzir uma interface (ex.: `GitHubApi`) e injetar a implementação, em vez de depender da classe concreta (inversão de dependência).
- Revisar o store: `setTypeFilter` e possivelmente outros setters podem não estar em uso na UI; remover ou expor de forma coerente (YAGNI). O mesmo para `getRateLimit` no cliente da API, se não for usado.
- Centralizar constantes (ex.: usuário padrão, staleTime) em um arquivo de config ou env, em vez de espalhadas em hooks e página.

**DRY e simplicidade**

- Os métodos `getUserRepositories` e `getStarredRepositories` no cliente seguem o mesmo padrão (GET com page/per_page); extrair um helper interno (ex.: `getPaginated`) para evitar repetição.
- Os hooks `useRepositories` e `useStarredRepositories` repetem o padrão (useQuery + useFilteredRepositories); um hook genérico (ex.: `useUserRepoList`) que receba a queryFn e o cache key poderia reduzir duplicação.
- Estados vazios e de erro em `RepositoryList` estão inline; extrair componentes reutilizáveis (ex.: `EmptyState`, `ErrorState`) para uso em outras listas ou páginas.

**Performance**

- Em `useStarredRepositories`, o `queryKey` inclui `filters`; a filtragem é feita no cliente, então o key pode ser só `['starred', username]` para evitar refetch desnecessário quando só os filtros mudam.
- Para listas muito grandes, considerar virtualização (ex.: react-window) em vez de renderizar todos os itens.
- Avaliar se todos os `useMemo`/`useCallback` na página principal são necessários; alguns podem ser simplificados (KISS) sem impacto perceptível.

**Testes e manutenção**

- Com uma interface para o cliente da API, fica mais simples mockar em testes unitários e E2E.
- Testes automatizados (hooks, filtros, formatação) ajudam a refatorar com segurança ao aplicar as melhorias acima.
