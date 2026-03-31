export interface CanvasBlockData {
  id: string;
  title: string;
  description: string;
  placeholder: string;
  content: string;
  category: string;
  gridSpan: string;
}

export const INITIAL_BLOCKS: CanvasBlockData[] = [
  {
    id: 'problem',
    title: 'O Problema',
    description: 'A descrição clara da "dor" que você quer curar.',
    placeholder: 'Qual o cenário crítico atual? Qual o impacto do problema?',
    content: '',
    category: 'CONTEXTO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'persona',
    title: 'O Público (Persona)',
    description: 'Quem sofre com o problema e quem será o usuário final.',
    placeholder: 'Quem são as pessoas impactadas? Qual o perfil do usuário?',
    content: '',
    category: 'CONTEXTO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'value-prop',
    title: 'Proposta de Solução AI-Based',
    description: 'Benefício que a solução traz que um software comum não traria.',
    placeholder: "Qual a 'mágica' exclusiva da inteligência artificial neste contexto?",
    content: '',
    category: 'SOLUÇÃO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'interaction',
    title: 'Mecanismos de Interação',
    description: 'Como a solução se apresenta e como o usuário interage.',
    placeholder: 'Chatbot, dashboard, API, extensão de navegador, voz?',
    content: '',
    category: 'OPERAÇÃO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'prediction',
    title: 'Ferramentas Utilizadas',
    description: 'As tecnologias, frameworks e bibliotecas que compõem a solução.',
    placeholder: 'Quais ferramentas, técnicas e tecnologias planeja utilizar?',
    content: '',
    category: 'MECÂNICA',
    gridSpan: 'col-span-12 md:col-span-4',
  },
  {
    id: 'guardrails',
    title: 'Guardrails',
    description: 'Mecanismos de segurança e validação que restringem o comportamento de modelos de IA',
    placeholder: 'Filtros de conteúdo, moderação de saída, restrições de domínio?',
    content: '',
    category: 'QUALIDADE',
    gridSpan: 'col-span-12 md:col-span-4',
  },
  {
    id: 'data-sources',
    title: 'Fontes de Dados (A Matéria-Prima)',
    description: 'De onde virão as informações para "ensinar" a IA. Elas são éticas?',
    placeholder: 'APIs, bancos de dados, logs históricos, sensores...',
    content: '',
    category: 'INFRAESTRUTURA',
    gridSpan: 'col-span-12 md:col-span-4',
  },
  {
    id: 'hallucination',
    title: 'Veracidade e Alucinação',
    description: 'Mecanismos de checagem para garantir que a IA não gere desinformação ou fatos inventados.',
    placeholder: 'Como você validará a precisão das respostas? Haverá RAG ou revisão humana?',
    content: '',
    category: 'GOVERNANÇA',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'transparency',
    title: 'Transparência e Explicabilidade',
    description: 'A capacidade de explicar por que a IA chegou àquela conclusão.',
    placeholder: 'Como o usuário saberá os motivos por trás da recomendação?',
    content: '',
    category: 'ÉTICA',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'automation-bias',
    title: 'Viés de Automação',
    description: 'Como garantir que o risco de confiar cegamente na máquina seja mitigado por design.',
    placeholder: 'Alertas de incerteza, revisões obrigatórias ou variações de resposta?',
    content: '',
    category: 'CULTURA',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'metrics',
    title: 'Métricas de Sucesso e ROI',
    description: 'Como saberemos que o projeto deu certo e se pagou.',
    placeholder: 'KPIs de negócio, precisão do modelo e economia de tempo.',
    content: '',
    category: 'RESULTADO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
];
