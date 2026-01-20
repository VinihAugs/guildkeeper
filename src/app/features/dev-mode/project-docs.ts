export type DevDocsCategoryId = 'architecture' | 'state' | 'ui' | 'performance';

export type DevDocsTopic = {
  title: string;
  challenge: string;
  solution: string;
  tradeoffs: string;
};

export type DevDocsCategory = {
  id: DevDocsCategoryId;
  label: string;
  icon: string; // Material Icons name (fonte material-icons)
  topics: readonly DevDocsTopic[];
};

/**
 * Bastidores do projeto (primeira pessoa).
 * Dica: qualquer termo técnico entre crases (`assim`) será destacado na UI.
 */
export const PROJECT_DOCS: readonly DevDocsCategory[] = [
  {
    id: 'architecture',
    label: 'Arquitetura',
    icon: 'account_tree',
    topics: [
      {
        title: 'Angular moderno (standalone + strict)',
        challenge:
          'Eu precisava de uma base que fosse fácil de manter, com baixo acoplamento e com “guard rails” fortes (tipos e padrões) sem criar um monstro de boilerplate.',
        solution:
          'Eu usei Angular 21 com `TypeScript --strict` e componentes `standalone`. As rotas ficam centralizadas em `app.routes.ts` e as features são carregadas via `loadComponent`, sem `NgModule` por feature.',
        tradeoffs:
          'Eu aceitei o trade-off de ser mais “opinionated” e exigir disciplina com imports por componente. Em troca, ganhei clareza (cada tela declara o que usa), lazy loading simples e uma estrutura que escala sem virar “módulo-centrismo”.',
      },
      {
        title: 'Camada de API previsível com interceptors funcionais',
        challenge:
          'Eu queria um fluxo HTTP consistente (auth, loading, mock) sem espalhar lógica de “infra” dentro de cada service/tela.',
        solution:
          'Eu configurei `HttpClient` com `withInterceptors` em `app.config.ts`. A ordem foi intencional: `mockApiInterceptor` (resolve `/api/*` localmente), depois `authInterceptor` (injeta `Authorization` quando existir token) e por fim `loadingInterceptor` (incrementa/decrementa o contador global).',
        tradeoffs:
          'Eu preferi `HttpInterceptorFn` (funcional) ao padrão de classe porque é mais direto, mais fácil de testar mentalmente e combina com Angular moderno. O trade-off é que você precisa ter cuidado com a ordem dos interceptors e com as condições (ex.: ignorar requests fora de `/api`).',
      },
      {
        title: 'Backend simulado (mock) como “contrato vivo”',
        challenge:
          'Eu precisava demonstrar UX + validações + fluxos (listagem, criação, erro) sem depender de um backend real durante o desenvolvimento.',
        solution:
          'Eu implementei um backend em memória em `mock-backend.ts` e interceptei chamadas `/api/*`. Ele simula latência (`sleep`) e retorna erros consistentes via `ApiError`, incluindo casos reais como duplicidade de título de missão.',
        tradeoffs:
          'Eu abri mão de “realismo” completo (não tem autenticação de verdade nem persistência) para ganhar velocidade e reprodutibilidade. Para uma etapa de produção, eu trocaria o mock por um backend real mantendo a mesma superfície de endpoints.',
      },
    ],
  },
  {
    id: 'state',
    label: 'Gerenciamento de Estado',
    icon: 'tune',
    topics: [
      {
        title: 'Estado local com `signal` (sem store global pesada)',
        challenge:
          'Eu queria estados de UI (sidebar aberta, loading local, filtros) simples e reativos sem introduzir uma dependência grande de store.',
        solution:
          'Eu usei `signal` em telas e no `Shell` para estados locais. Para o loading global, eu centralizei em `LoadingService` com um contador (`signal`) que os interceptors manipulam.',
        tradeoffs:
          'Eu não usei NgRx/Redux porque o escopo atual não exige uma store global com reducers/efeitos. O trade-off é que, se o produto crescer para múltiplas telas compartilhando estado complexo, pode valer migrar algumas partes para uma store (mantendo `signals` onde faz sentido).',
      },
      {
        title: 'Tabela de membros: `MatTableDataSource` + filtro composto',
        challenge:
          'Eu precisava de ordenação, paginação e filtros múltiplos (texto + classe + patente + status) de um jeito pragmático.',
        solution:
          'Eu usei `MatTableDataSource` com `MatSort` e `MatPaginator`. Para filtros múltiplos, eu serializei um objeto em JSON no `dataSource.filter` e implementei um `filterPredicate` que entende esse payload.',
        tradeoffs:
          'Eu preferi essa abordagem ao “filtrar no template” porque mantém performance/ordenação/paginação integradas no datasource. O trade-off é que o filtro vira string (por contrato do Material), então eu preciso de `JSON.parse` e um pouco mais de cuidado com tipos.',
      },
      {
        title: 'Formulários reativos + validação assíncrona (missões)',
        challenge:
          'Eu queria UX de validação realista (sincrona + assíncrona) para o “título único” sem travar digitação e sem requests em excesso.',
        solution:
          'Eu usei `ReactiveFormsModule` e um `AsyncValidatorFn` com `timer(250)` para debouncing, chamando `quests.questTitleExists(title)` e retornando `{ titleTaken: true }` quando necessário.',
        tradeoffs:
          'Eu preferi validar no `AsyncValidatorFn` em vez de validar só no submit para feedback imediato. O trade-off é lidar com estados `pending` e com a possibilidade de falha de rede (nesse caso eu falho “aberto” e não bloqueio o usuário).',
      },
    ],
  },
  {
    id: 'ui',
    label: 'Desafios de UI',
    icon: 'auto_awesome',
    topics: [
      {
        title: 'Tema “fantasia” sem fugir do ecossistema Angular',
        challenge:
          'Eu precisava manter um tema forte (névoa, brasas, tipografia) sem sacrificar a produtividade dos componentes prontos do Angular Material.',
        solution:
          'Eu mantive a base visual em `styles.scss` (camadas ambientais + `glass-card`) e uso classes utilitárias no template. Os componentes do Material entram onde agregam (tabela, dialogs, selects, snackbars), com a tipografia do projeto (`Inter` + `MedievalSharp`).',
        tradeoffs:
          'Eu aceitei uma mistura controlada: utilitários para layout e Material para comportamento/acessibilidade. O trade-off é que exige consistência de design (por isso eu centralizei o “look & feel” no `glass-card` e nas cores âmbar/slate).',
      },
      {
        title: 'Sidebar “colapsável” com feedback visual',
        challenge:
          'Eu queria uma sidebar que colapsa sem quebrar navegação, mantendo ícones visíveis e reduzindo ruído quando fechada.',
        solution:
          'No `Shell`, eu controlo `isSidebarOpen` via `signal` e alterno largura (`w-64`/`w-20`). Quando fechada, eu mostro um botão de “menu” só na área do topo e deixo os ícones centralizados.',
        tradeoffs:
          'Eu preferi fazer isso no layout base (em vez de um componente de menu “genérico”) para garantir pixel-perfect com o tema. O trade-off é menos reuso fora desse layout — o que é ok para um app com uma shell única.',
      },
    ],
  },
  {
    id: 'performance',
    label: 'Performance',
    icon: 'speed',
    topics: [
      {
        title: 'Mudanças baratas com `ChangeDetectionStrategy.OnPush`',
        challenge:
          'Eu queria evitar re-renderizações desnecessárias e manter a UI fluida, especialmente com tabela e animações de fundo.',
        solution:
          'Eu configurei as páginas como `ChangeDetectionStrategy.OnPush` e usei `signals`/`MatTableDataSource` para atualizações pontuais.',
        tradeoffs:
          'O trade-off de `OnPush` é que você precisa ser disciplinado com mutações. Em troca, fica muito mais previsível entender “quando” e “por quê” a tela atualiza.',
      },
      {
        title: 'Lazy loading por rota (sem custo inicial alto)',
        challenge:
          'Eu queria que o app abrisse rápido e que cada feature fosse carregada quando realmente necessária.',
        solution:
          'As rotas são `loadComponent`, então `Members` e `QuestNew` só entram no bundle quando o usuário navega até elas.',
        tradeoffs:
          'O trade-off é que a primeira navegação para uma feature pode ter um micro-delay. Para o usuário final isso costuma ser um bom negócio (TTI menor) e pode ser mitigado com preloading se virar necessário.',
      },
    ],
  },
];


