export type FunnelSegment = {
  id: string;
  name: string;
  description: string;
  note: string;
  metrics: { label: string; value: string }[];
  insight: string;
};

export const FUNNEL_DATA: FunnelSegment[] = [
  {
    id: "exposicao",
    name: "Exposição",
    description: "O primeiro contato do usuário com a marca através de anúncios, redes sociais ou buscas orgânicas.",
    note: "Entrada principal, maior diâmetro direito",
    metrics: [{ label: "Alcance", value: "100.000+" }, { label: "CPM", value: "$4.50" }],
    insight: "Custo por mil impressões (CPM) altamente competitivo. O grande volume aqui garante oxigenação do topo de funil, indicando potencial massivo de escala com injeção de capital focado nos canais vencedores."
  },
  {
    id: "atencao",
    name: "Atenção",
    description: "O usuário para de rolar o feed e presta atenção na sua mensagem. Captura de olhar e retenção inicial.",
    note: "Primeiros 3 segundos",
    metrics: [{ label: "CTR", value: "3.2%" }, { label: "Visualizações", value: "25.000" }],
    insight: "Com CTR de 3.2%, os criativos estão captando a atenção acima da média. O gancho inicial (hook) nos três primeiros segundos do vídeo foi validado e deve servir de molde para futuros anúncios."
  },
  {
    id: "interesse",
    name: "Interesse",
    description: "Engajamento com o conteúdo. O usuário acessa a landing page ou assiste ao vídeo completo.",
    note: "Tempo na página aumenta",
    metrics: [{ label: "Sessões", value: "8.500" }, { label: "Bounce Rate", value: "45%" }],
    insight: "Uma taxa de rejeição (Bounce Rate) de 45% pode ser otimizada melhorando a performance de carregamento da Landing Page ou ajustando a promessa inicial versus entrega visual na primeira dobra."
  },
  {
    id: "qualificacao",
    name: "Qualificação",
    description: "Filtro principal. Apenas os leads que realmente têm fit com o produto passam por aqui. Maior gargalo.",
    note: "Gargalo da ampulheta, menor diâmetro",
    metrics: [{ label: "Leads", value: "1.200" }, { label: "CPL", value: "$12.00" }],
    insight: "CPL sustentável, porém o volume reflete um gargalo severo. A transição de visitante para lead requer redução de fricção—idealmente encurtando o formulário ou oferecendo iscas digitais mais densas."
  },
  {
    id: "compromisso",
    name: "Compromisso",
    description: "O usuário adiciona ao carrinho, agenda uma reunião ou inicia o trial. Intenção clara de conversão.",
    note: "Alta intenção de compra",
    metrics: [{ label: "Oportunidades", value: "350" }, { label: "Taxa Conv.", value: "29%" }],
    insight: "Com ótima taxa de microconversão de 29%, os leads sentem valor na proposta. Automações de e-mail e retargeting no fluxo devem focar diretamente nos 71% restantes que hesitaram nesta etapa."
  },
  {
    id: "decisao",
    name: "Decisão",
    description: "O fechamento da venda ou checkout. O dinheiro troca de mãos e o momento da conversão é concretizado.",
    note: "Checkout finalizado",
    metrics: [{ label: "Vendas", value: "95" }, { label: "CAC", value: "$150.00" }],
    insight: "O Custo de Aquisição (CAC) está saudável. No entanto, o drop out no momento da transação sugere que fricções nos métodos de pagamento ou falta de selos de segurança no checkout podem estar freando vendas."
  },
  {
    id: "retencao",
    name: "Retenção",
    description: "O usuário tem sucesso com o produto, faz upsell e recomenda a marca. O funil se expande novamente em LTV.",
    note: "Saída, maior diâmetro esquerdo",
    metrics: [{ label: "LTV", value: "$950" }, { label: "Churn", value: "2.1%" }],
    insight: "Churn baixíssimo com excelente Life Time Value, confirmando altíssimo Product-Market Fit. Este é o motor do ciclo infinito: focar esforços da equipe CSM em dinâmicas de upsell orgânico."
  }
];
