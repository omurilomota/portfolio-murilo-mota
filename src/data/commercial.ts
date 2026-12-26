export const CONTACT = {
  name: "Murilo Mota",
  role: "Soluções digitais para pequenos negócios",
  location: "Junqueirópolis · Nova Alta Paulista",
  whatsappNumber: "5518998133524",
  whatsappDisplay: "55 (18) 99813-3524",
  githubUrl: "https://github.com/omurilomota",
  siteUrl: "https://portfolio-murilo-mota.vercel.app",
} as const;

export const GENERAL_WHATSAPP_MESSAGE =
  "Olá, Murilo! Vi seu site e quero conversar sobre uma solução digital para o meu negócio.";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatBRL(value: number): string {
  return brlFormatter.format(value);
}

export type Solution = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  problem: string;
  description: string;
  benefits: string[];
  projectIds: string[];
  whatsappMessage: string;
};

export const SOLUTIONS: Solution[] = [
  {
    id: "presenca-digital",
    index: "01",
    title: "Presença digital",
    tagline: "Sites institucionais e páginas comerciais",
    problem:
      "Quando o cliente procura o negócio, ele precisa entender o que você faz e como falar com você.",
    description:
      "Estruturamos a presença online com serviços, conteúdo e um caminho claro de contato.",
    benefits: ["Vitrine dos serviços", "Conteúdo organizado", "Contato pelo WhatsApp"],
    projectIds: [
      "goldoni-contadores",
      "classe-a-contabilidade",
      "paroquia-santo-antonio",
      "casa-das-portas",
    ],
    whatsappMessage:
      "Olá, Murilo! Tenho interesse em uma solução de presença digital para o meu negócio. Poderia me mostrar o escopo?",
  },
  {
    id: "vendas-digitais",
    index: "02",
    title: "Vendas digitais",
    tagline: "Catálogos, cardápios e pedidos",
    problem:
      "Cardápio, produtos e pedidos ficam dispersos entre mensagens, planilhas e telefone.",
    description:
      "Organizamos a escolha do produto e o contato com o negócio em uma experiência simples no celular.",
    benefits: ["Produtos e categorias", "Pedido ou orçamento organizado", "Fluxo simples no celular"],
    projectIds: ["fastburger", "ponto-do-almoco", "agrovale-racoes", "emporio-paulista"],
    whatsappMessage:
      "Olá, Murilo! Tenho interesse em um catálogo digital, cardápio ou fluxo de pedidos para o meu negócio.",
  },
  {
    id: "automacao",
    index: "03",
    title: "Automação",
    tagline: "Agendamentos, painéis e sistemas operacionais",
    problem:
      "Agendamentos, orçamentos e controles operacionais dependem de trabalho manual e mensagens soltas.",
    description:
      "Desenhamos o fluxo do seu processo com agendamentos, painéis administrativos e sistemas sob medida.",
    benefits: ["Agenda e pedidos", "Painel para a equipe", "Fluxos personalizados"],
    projectIds: ["smc-hair-studio", "serralheria-ribeiro", "autovia-veiculos", "ikeda-distribuidora"],
    whatsappMessage:
      "Olá, Murilo! Tenho interesse em automação, agendamento ou um painel para o meu negócio. Poderia conversar sobre o processo?",
  },
];

export type Plan = {
  id: string;
  index: string;
  name: string;
  description: string;
  setupPrice: number;
  monthlyPrice: number;
  setupFrom?: boolean;
  monthlyFrom?: boolean;
  setupIncludes: string[];
  monthlyIncludes: string[];
};

export const PLANS: Plan[] = [
  {
    id: "site-institucional",
    index: "01",
    name: "Site institucional",
    description: "Para apresentar o negócio, os serviços e o canal de contato.",
    setupPrice: 790,
    monthlyPrice: 99,
    setupIncludes: [
      "Estrutura e páginas iniciais",
      "Conteúdo e imagens fornecidos pelo cliente",
      "Configuração do canal de contato",
    ],
    monthlyIncludes: [
      "Suporte ao site publicado",
      "Suporte por WhatsApp",
      "Pequenos ajustes de conteúdo",
    ],
  },
  {
    id: "catalogo-digital",
    index: "02",
    name: "Catálogo digital",
    description: "Para apresentar produtos, serviços e receber interesse ou orçamento.",
    setupPrice: 1200,
    monthlyPrice: 149,
    setupIncludes: [
      "Catálogo com categorias e produtos",
      "Busca, filtros ou lista de interesse",
      "Configuração do fluxo de contato",
    ],
    monthlyIncludes: [
      "Atualização de produtos e conteúdo",
      "Suporte por WhatsApp",
      "Pequenos ajustes de layout",
    ],
  },
  {
    id: "pedidos-agendamentos",
    index: "03",
    name: "Pedidos e agendamentos",
    description: "Para organizar pedidos, reservas ou horários sem complicar o atendimento.",
    setupPrice: 2500,
    monthlyPrice: 299,
    setupIncludes: [
      "Cardápio ou agenda configurável",
      "Fluxo de pedido ou agendamento",
      "Mensagem organizada para o WhatsApp",
    ],
    monthlyIncludes: [
      "Manutenção do fluxo contratado",
      "Suporte por WhatsApp",
      "Pequenos ajustes de cardápio ou agenda",
    ],
  },
  {
    id: "sistemas-personalizados",
    index: "04",
    name: "Sistemas personalizados",
    description: "Para automatizar um processo que não cabe em uma solução pronta.",
    setupPrice: 4500,
    monthlyPrice: 499,
    setupFrom: true,
    monthlyFrom: true,
    setupIncludes: [
      "Análise do processo e protótipo",
      "Módulos definidos no escopo",
      "Configuração dos cadastros iniciais",
    ],
    monthlyIncludes: [
      "Manutenção dos módulos contratados",
      "Suporte por WhatsApp",
      "Pequenos ajustes combinados",
    ],
  },
];

export const PRICING_NOTES = {
  intro:
    "Os valores são iniciais e sujeitos à análise do escopo. Antes de iniciar, você recebe uma proposta com o que está incluído, o que é mensal e o que fica para orçar à parte.",
  support:
    "O suporte e as pequenas alterações de conteúdo são combinados no escopo. Os limites de horas e a periodicidade aparecem na proposta; novos módulos e integrações são orçados separadamente.",
  custom:
    "Serviços adicionais e funcionalidades personalizadas são avalidas pela complexidade, integrações e tempo de desenvolvimento. O valor adicional é apresentado antes do início.",
  exclusions:
    "Hospedagem, domínio, backups, segurança e disponibilidade não são inclusos automaticamente. As condições e os custos desses serviços são definidos no escopo do projeto.",
} as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Entendemos a necessidade do negócio.",
    text: "Conversamos sobre o problema, o público e o fluxo que precisa funcionar melhor.",
  },
  {
    number: "02",
    title: "Apresentamos uma demonstração.",
    text: "Mostramos um exemplo próximo do seu segmento para você testar a solução.",
  },
  {
    number: "03",
    title: "Personalizamos a solução.",
    text: "Ajustamos conteúdo, regras e integrações ao que foi combinado.",
  },
  {
    number: "04",
    title: "Implantamos e configuramos.",
    text: "Configuramos o ambiente e orientamos quem vai usar o sistema.",
  },
  {
    number: "05",
    title: "Prestamos suporte e manutenção.",
    text: "Acompanhamos os ajustes e o suporte dentro do escopo contratado.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Preciso pagar tudo antecipadamente?",
    answer:
      "Depende da proposta. O valor da implantação e o que é mensal são apresentados antes da contratação, para você saber exatamente o que está contratando.",
  },
  {
    question: "Posso usar meu próprio domínio?",
    answer:
      "Sim. O domínio pode ser usado no seu projeto; registro, configuração e custos são combinados separadamente, quando aplicável.",
  },
  {
    question: "Como funciona a mensalidade?",
    answer:
      "Ela cobre a manutenção e o suporte descritos no plano e no escopo. Pequenos ajustes são combinados; novos recursos entram em análise separada.",
  },
  {
    question: "Posso solicitar alterações?",
    answer:
      "Sim. Pequenas alterações de conteúdo podem ser solicitadas pelo suporte. Mudanças de estrutura ou novas funcionalidades são orçadas antes.",
  },
  {
    question: "O site funciona no celular?",
    answer:
      "Este site e as demonstrações são responsivos. Nos projetos implantados, o layout e os fluxos são conferidos no celular.",
  },
  {
    question: "Posso cancelar o serviço?",
    answer:
      "As condições de cancelamento e o aviso necessário são definidos na proposta, antes da contratação.",
  },
  {
    question: "Quanto custa adicionar novas funcionalidades?",
    answer:
      "Depende do escopo, das integrações e do tempo de desenvolvimento. Você recebe uma proposta com o valor antes de iniciar.",
  },
] as const;
