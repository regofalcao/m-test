# Decisões técnicas e arquiteturais

Este documento descreve as decisões de arquitetura e código tomadas no projeto e as razões que as fundamentam. Serve como referência para revisão e para quem for dar manutenção no código.

---

## 1. Estrutura de pastas

**Decisão:** Organização por tipo (feature-like) em vez de por feature pura: `app/`, `components/`, `lib/`, `store/`, `types/`.

**Razões:**

- O domínio é pequeno (um fluxo principal: usuário, repos, busca, detalhe). Uma pasta por feature geraria muitas pastas com poucos arquivos e pouco ganho de coesão.
- Separação clara de responsabilidades: `app` = rotas e layout; `components` = UI; `lib` = lógica de dados e utilitários; `store` = estado global; `types` = contratos compartilhados. Quem abre o projeto entende rápido onde colocar código novo.
- `lib/` agrupa api, hooks, providers e utils: tudo que não é componente nem rota, mas é usado por eles. Evitar misturar “onde fica a API” com “onde fica o hook”.
- Manter tipos em `types/` centraliza os contratos da API e do app; qualquer mudança no contrato do GitHub passa por um lugar só.

---

## 2. Next.js App Router e Server vs Client Components

**Decisão:** Usar App Router (Next.js 16). Layout e página de detalhe como Server Components onde possível; página principal e componentes interativos com `'use client'`.

**Razões:**

- App Router é o modelo recomendado e traz melhor suporte a streaming, layouts e carregamento.
- O layout raiz só envolve com `QueryProvider` e fontes; como o TanStack Query exige cliente, o provider é Client, mas o próprio layout permanece server-side.
- A página principal (`page.tsx`) é toda client porque concentra estado (Zustand), efeitos (useEffect para username padrão) e vários hooks de dados. Tentar dividir em server/client aqui acrescentaria complexidade sem benefício claro.
- A rota `/repos/[owner]/[repo]` poderia ter um wrapper server que só passa params; hoje está client por simplicidade e porque o conteúdo visível depende de dados da API via React Query.

**Alternativa:** Manter tudo em client. Escolhemos marcar apenas o necessário como client para deixar espaço para otimizações futuras (ex.: metadados ou dados iniciais no server) sem reestruturar tudo.

---

## 3. Cliente da API: classe com instância única

**Decisão:** Uma classe `GitHubApiClient` com uma instância exportada (`githubApi`). Métodos por recurso (getUser, getUserRepositories, getStarredRepositories, searchRepositories, getRepositoryDetails).

**Razões:**

- Um único ponto de configuração (baseURL, headers, timeout, interceptors). Qualquer mudança de comportamento da API (ex.: auth, retry) fica em um lugar.
- Responsabilidade única: a classe só fala com a API do GitHub e devolve dados tipados. Quem consome (hooks) não conhece Axios nem detalhes de headers.
- Métodos assíncronos retornam `Promise<GitHubApiResponse<T>>`; os hooks fazem `response.data` e eventualmente usam headers se precisarem (ex.: rate limit). Contrato explícito e estável.
- Interceptors tratam erro de rede, 4xx/5xx e erro genérico, sempre rejeitando com `ApiError`. Hooks e UI podem usar `getErrorMessage()` e `isRateLimitError()` dos utils sem checagens ad hoc.

**Trade-off:** A dependência direta dos hooks em `githubApi` (instância concreta) dificulta testes unitários com mock. Para testes, uma evolução natural é extrair uma interface (ex.: `GitHubApi`) e injetar a implementação (ver README, seção “Melhorias possíveis”).

---

## 4. Hooks de dados e filtros

**Decisão:** Um hook por “fonte” de dados (useUser, useRepositories, useStarredRepositories, useSearch, useRepositoryDetails). Filtragem e ordenação feitas no cliente por um hook puro `useFilteredRepositories(repositories, filters)` reutilizado onde há lista de repos.

**Razões:**

- Cada hook encapsula queryKey, queryFn, enabled e staleTime. A página não sabe como os dados são buscados; só usa “user”, “repositories”, “search results”.
- `enabled` controla quando a query roda (ex.: useRepositories só quando há username e não está em busca global). Evita requisições desnecessárias e respeita o rate limit.
- Filtros (linguagem, tipo, sort, order) são do estado global (Zustand). A API do GitHub não expõe todos esses filtros da mesma forma; aplicar no cliente após o fetch mantém a API simples e a UX consistente (mesmos filtros para repos do usuário e para busca).
- `useFilteredRepositories` é uma função pura (dados + filters → lista filtrada/ordenada). Usada em useRepositories, useStarredRepositories e na página para os resultados de busca. Uma única implementação da lógica de filtro (DRY).
- useRepositories e useStarredRepositories devolvem `data` (já filtrada), `originalData` (sem filtro) e o resto do retorno do useQuery. A UI precisa de originalData para contagem nas tabs e para empty state (“não tem repos” vs “filtros não retornaram nada”).

**Trade-off:** useRepositories e useStarredRepositories repetem o padrão (useQuery + useFilteredRepositories). Um hook genérico (ex.: useUserRepoList) poderia reduzir duplicação; hoje a duplicação é pequena e a leitura de cada hook é muito clara (KISS).

---

## 5. Tipos: type, tipos da API, sem any

**Decisão:** Tipos em `types/` com `type` (não `interface`); tipos da API espelhando o que o GitHub devolve; `GitHubApiResponse<T>` e `ApiError` para respostas e erros; nenhum `any`.

**Razões:**

- `type` é suficiente para este projeto; não há necessidade de declaration merging ou extensão de interface. O padrão do projeto é `type` para objetos e unions.
- Tipos da API (Repository, User, SearchResponse, etc.) documentam o contrato e garantem que o cliente e os hooks usem os mesmos campos. Erros de refatoração aparecem em tempo de compilação.
- `ApiError` com `message` (e opcionalmente `status`, `documentation_url`) é o que os interceptors e os utils (getErrorMessage, isRateLimitError) esperam. Tratamento de erro consistente em toda a aplicação.
- `GitHubApiResponse<T>` deixa explícito que toda resposta traz `data` e headers; se no futuro precisarmos de paginação ou rate limit na UI, o tipo já está preparado.
- Proibição de `any`: onde o tipo não é conhecido, usa-se `unknown` e type guards (ex.: `isApiError`). Isso evita erros silenciosos e força tratamento explícito.

---

## 6. Debounce e SearchBar

**Decisão:** SearchBar mantém estado local do input e aplica debounce (500 ms) antes de atualizar o store; Enter dispara a busca imediata.

**Razões:**

- Atualizar o store a cada tecla dispararia muitas queries e re-renders. Debounce reduz requisições e melhora a experiência.
- Estado local no input permite digitar sem lag; o valor no store só é atualizado após o delay ou ao pressionar Enter. O usuário tem controle explícito com Enter.
- O debounce está implementado dentro do SearchBar (setTimeout/clearTimeout) em vez de usar o hook useDebounce para o valor que vai ao store. Isso mantém o controle no próprio componente (quando limpar, quando aplicar). useDebounce existe no projeto e poderia ser usado para alinhar o valor enviado à query com o valor exibido, se quisermos padronizar depois.

---

## 7. Princípios aplicados (resumo)

- **SOLID:** Cliente de API com responsabilidade única; hooks com uma fonte de dados cada; tipos e erros com contratos bem definidos. Possível evolução: interface do cliente para inversão de dependência em testes.
- **KISS:** Uma store, um cliente HTTP, hooks diretos. Evitamos abstrações prematuras (ex.: hook genérico de lista, config único) onde não traziam benefício claro.
- **YAGNI:** Sem paginação, sem auth, sem arquivo de config global enquanto não houver demanda. Filtros de tipo (sources/forks/archived) no store preparados para uso futuro, mas sem UI pesada se não for necessária.
- **DRY:** useFilteredRepositories centraliza filtro/ordenação; extractHeaders e interceptors centralizam resposta e erro; getErrorMessage e type guards centralizam tratamento de erro; tipos em `types/` evitam definições duplicadas.

---

## 8. O que eu mudaria ou evoluiria

- **Testes:** Adicionar testes unitários para useFilteredRepositories, getErrorMessage e para o cliente da API (via interface mockada). E2E para o fluxo principal (abrir app, trocar tab, buscar, abrir detalhe).
- **Página principal:** Extrair a lógica que define displayRepositories, isLoading, error e emptyMessage para um hook (ex.: useRepositoryViewState) para deixar a página mais declarativa e testável.
- **Cliente da API:** Introduzir interface `GitHubApi` e injetar no provider ou nos hooks para facilitar mocks e testes.
- **queryKey em useStarredRepositories:** Remover `filters` do queryKey, pois a filtragem é no cliente; assim evita refetch quando só os filtros mudam.
- **Empty/Error state:** Componentes reutilizáveis (EmptyState, ErrorState) em vez de JSX inline em RepositoryList, para reuso em outras telas.

Estas evoluções não foram feitas de início para manter o escopo alinhado ao tempo do teste e ao princípio de não implementar o que ainda não é necessário (YAGNI), mas são os próximos passos que eu priorizaria em um projeto em produção.
