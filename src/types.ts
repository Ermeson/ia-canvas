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
    title: 'O Problema e o Público (Persona)',
    description: 'A descrição clara da "dor" que você quer curar e de quem sofre com ela.',
    placeholder: 'Quem são as pessoas impactadas? Qual o cenário crítico atual?',
    content: '',
    category: 'CONTEXTO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'value-prop',
    title: 'A Proposta de Valor da IA',
    description: 'O benefício único que a IA traz para a solução que um software comum não traria.',
    placeholder: "Qual a 'mágica' exclusiva da inteligência artificial neste contexto?",
    content: '',
    category: 'SOLUÇÃO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'collaboration',
    title: 'Colaboração Humano-IA',
    description: 'Como o funcionário e a máquina vão trabalhar juntos no dia a dia.',
    placeholder: 'Automação total, assistência em tempo real ou revisão posterior?',
    content: '',
    category: 'OPERAÇÃO',
    gridSpan: 'col-span-12 md:col-span-6 lg:col-span-3',
  },
  {
    id: 'action',
    title: 'Ação e Decisão (O Próximo Passo)',
    description: 'O que acontece imediatamente após a IA dar o resultado.',
    placeholder: 'Quem toma a decisão final? Qual o workflow automático disparado?',
    content: '',
    category: 'EXECUÇÃO',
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
    id: 'judgment',
    title: 'O Julgamento Humano (O Peso do Erro)',
    description: 'Definição de quão aceitável é um erro da máquina e qual o valor do acerto.',
    placeholder: 'Qual o custo de um falso positivo ou negativo?',
    content: '',
    category: 'QUALIDADE',
    gridSpan: 'col-span-12 md:col-span-4',
  },
  {
    id: 'data-sources',
    title: 'Fontes de Dados (A Matéria-Prima)',
    description: 'De onde virão as informações para "ensinar" a IA.',
    placeholder: 'APIs, bancos de dados, logs históricos, sensores...',
    content: '',
    category: 'INFRAESTRUTURA',
    gridSpan: 'col-span-12 md:col-span-4',
  },
  {
    id: 'privacy',
    title: 'Privacidade e LGPD',
    description: 'Garantir que a solução respeite as leis brasileiras de proteção de dados.',
    placeholder: 'Como os dados pessoais são tratados e protegidos?',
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
    id: 'change-management',
    title: 'Gestão de Mudança',
    description: 'O plano para que as pessoas aceitem e usem a nova ferramenta.',
    placeholder: 'Treinamentos, comunicação interna e mitigação de medos.',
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
