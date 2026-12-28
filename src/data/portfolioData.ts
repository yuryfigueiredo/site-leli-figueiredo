import type {
  PortfolioData,
  Project,
  ProjectMedia,
} from "./types";

/**
 * ============================================================================
 *  CONFIGURAÇÃO CENTRAL DO PORTFÓLIO — LELI FIGUEIREDO
 * ============================================================================
 *  Todo texto, crédito, marca, imagem, contato e rótulo de interface do site
 *  vive neste arquivo. Os componentes apenas consomem estes dados.
 *
 *  Fonte de verdade: conteúdos fornecidos pelo contratante (não verificados por
 *  pesquisa independente). Campos ausentes ficam como `null`/lista vazia e as
 *  pendências estão registradas em `publicationChecklist` e em `pendingChecks`
 *  de cada obra. Consulte também o README.md.
 * ============================================================================
 */

const noMedia: ProjectMedia = { image: null, video: null, externalLink: null };

/** Cria um registro de obra com valores neutros por padrão (nada é inventado). */
function project(
  data: Partial<Project> &
    Pick<Project, "id" | "slug" | "title" | "categories" | "periodLabel">,
): Project {
  return {
    kind: "work",
    presentationCategory: null,
    role: null,
    associatedCredit: null,
    description: null,
    organizations: [],
    media: noMedia,
    featuredOrder: null,
    actionLabel: null,
    publicationStatus: "public",
    pendingChecks: [],
    withheldClaims: [],
    sourceNotes: [],
    ...data,
  };
}

const ROLE_ROOTS = "Assistência a João Paulo de Carvalho";
const ROOTS_NOTE =
  'Função derivada do título do grupo "Raízes — Assistência a João Paulo de Carvalho" do briefing.';
const GROUPED_SERIES_NOTE =
  'Origem do agrupamento 7 Chances Para... / Sem Bloqueio: "Edição completa de temporadas infantojuvenis e dramáticas para canais pagos e plataformas globais". Não atribuir cada formato a uma obra específica sem confirmação.';
const SPLIT_NOTE =
  "Título desmembrado de um agrupamento original; o período é o do agrupamento, sem dedução de datas individuais.";

/**
 * ORDEM EDITORIAL (explícita e determinística): a ordem desta lista é a ordem do
 * catálogo na visão "Todos" e nos filtros. Segue o ano final do período informado
 * (do mais recente ao mais antigo); registros sem ano (Big Brother Brasil e o
 * reality inédito) têm posição editorial fixa. Nenhuma data foi inventada.
 */
const projects: Project[] = [
  project({
    id: "reality-show-inedito",
    slug: "reality-show-inedito",
    title: "Reality Show Inédito",
    categories: ["tv-streaming"],
    periodLabel: "Projeto Recente",
    publicationStatus: "on-hold",
    pendingChecks: [
      "Confirmar a forma de crédito do projeto.",
      "Obter autorização para divulgar o projeto.",
    ],
    sourceNotes: [
      "Título, cliente e data não foram informados e não devem ser inventados.",
    ],
  }),

  project({
    id: "casa-do-patrao",
    slug: "casa-do-patrao",
    title: "Casa do Patrão",
    categories: ["tv-streaming"],
    presentationCategory: "Reality Shows",
    periodLabel: "2026",
    role: "Editora",
    description:
      "Reality show de confinamento da Record TV e Disney+, criado por Boninho.",
    organizations: ["Record TV", "Disney+"],
    media: {
      image: {
        src: "/images/projetos/casa-do-patrao.jpg",
        alt: "Moradores reunidos na sala da casa do reality Casa do Patrão",
        width: 1920,
        height: 1080,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "RLH0Qn5v8yo",
        status: "available",
        checkedOn: "2026-11-02",
      },
      externalLink: null,
    },
    featuredOrder: 1,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "Estreia em 27 de abril de 2026, na Record TV e no Disney+ (verificado em 2026-11-02).",
    ],
  }),

  project({
    id: "marietta-baderna",
    slug: "marietta-baderna-dos-palcos-ao-dicionario",
    title: "Marietta Baderna: Dos Palcos ao Dicionário",
    shortTitle: "Marietta Baderna",
    categories: ["cinema", "documentarios"],
    presentationCategory: "Cinema • Longa documental",
    periodLabel: "2025",
    role: "Editora",
    description: "Dirigido por Mariana Alvim, com Ana Botafogo.",
    media: {
      image: {
        src: "/images/projetos/marietta-baderna.jpg",
        alt: "Frame oficial de Marietta Baderna: Dos Palcos ao Dicionário, dirigido por Mariana Alvim",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "i5uQ5QtVSGo",
        status: "available",
        checkedOn: "2026-10-13",
      },
      externalLink: null,
    },
    featuredOrder: 2,
    actionLabel: "Ver projeto",
    withheldClaims: [
      {
        text: "Selecionado ao Prêmio Grande Otelo",
        reason:
          "Informação fornecida; confirmar antes da exibição pública. Não transformar seleção em indicação, prêmio ou vitória.",
      },
    ],
    pendingChecks: [
      "Confirmar o reconhecimento relacionado ao Grande Otelo antes de exibir.",
      "Confirmar que o vídeo i5uQ5QtVSGo é o trailer pretendido e que o uso é autorizado.",
    ],
    sourceNotes: [
      "Registro único para Cinema & Longas e Documentários.",
      "Vídeo respondeu ao oEmbed do YouTube em 2026-10-13 (publicado em canal de terceiros: Cinesystem).",
    ],
  }),

  project({
    id: "turne-caetano-bethania",
    slug: "turne-caetano-bethania",
    title: "Turnê Caetano & Bethânia",
    categories: ["shows"],
    presentationCategory: "Música & Grandes Eventos",
    periodLabel: "2024",
    role: "Editora",
    description: "Edição das projeções visuais da turnê.",
    media: {
      image: {
        src: "/images/projetos/turne-caetano-bethania.jpg",
        alt: "Registro visual da Turnê Caetano & Bethânia, com projeções de palco e telão",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "tjRsRKqBi7A",
        status: "available",
        checkedOn: "2026-10-16",
      },
      externalLink: null,
    },
    featuredOrder: 3,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "A conexão com Prenda Minha é desenvolvida na biografia, sem repetir a narrativa aqui.",
    ],
  }),

  project({
    id: "sem-bloqueio",
    slug: "sem-bloqueio",
    title: "Sem Bloqueio",
    categories: ["tv-streaming"],
    presentationCategory: "Séries de TV & Streaming",
    periodLabel: "1ª a 3ª temporada • 2022/2024",
    role: "Editora",
    description:
      "Série documental do SporTV que acompanha os bastidores e desafios da Seleção Brasileira Feminina de Vôlei rumo aos Jogos Olímpicos.",
    organizations: ["SporTV", "Canal Azul"],
    media: {
      image: {
        src: "/images/projetos/sem-bloqueio.jpg",
        alt: "Registro oficial da série documental Sem Bloqueio no SporTV",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "H67ooV0U_ck",
        status: "available",
        checkedOn: "2026-10-21",
      },
      externalLink: {
        url: "https://globoplay.globo.com/sem-bloqueio/t/99pGLYfjdY/",
        label: "Ver no Globoplay",
      },
    },
    featuredOrder: 4,
    actionLabel: "Ver projeto",
    pendingChecks: [
      "Confirmar a plataforma/canal individual (o destaque original reunia duas obras e duas plataformas: HBO Max / Discovery).",
    ],
    sourceNotes: [
      GROUPED_SERIES_NOTE,
      "Endereço do Globoplay verificado em 2026-11-02: o id antigo (5D69j5kP3L) caiu e a página viva é 99pGLYfjdY.",
    ],
  }),

  project({
    id: "no-ano-que-vem",
    slug: "no-ano-que-vem",
    title: "No Ano que Vem",
    categories: ["tv-streaming"],
    presentationCategory: "Séries",
    periodLabel: "2023",
    role: "Editora",
    organizations: ["Fina Flor Filmes", "Canal Brasil"],
    media: {
      image: {
        src: "/images/projetos/no-ano-que-vem.jpg",
        alt: "Ana (Júlia Lemmertz) e Bel (Jeniffer Dias) lado a lado num banco de jardim à noite na série No Ano Que Vem",
        width: 1442,
        height: 811,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "3TLBYamEUDA",
        status: "available",
        checkedOn: "2026-10-21",
      },
      externalLink: null,
    },
    featuredOrder: 5,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "A imagem é um frame limpo do próprio vídeo vinculado (3TLBYamEUDA), sem a arte de divulgação que estava antes.",
      "O teaser inteiro é uma única cena noturna, por isso a vinheta continua escura nas bordas.",
    ],
  }),

  project({
    id: "abre-coxia",
    slug: "abre-coxia",
    title: "Abre a Coxia",
    categories: ["documentarios"],
    periodLabel: "2023",
    role: "Editora",
    description:
      "Série de bastidores do teatro brasileiro, dirigida por Liz Reis, exibida no Canal Arte1.",
    organizations: ["Canal Arte1"],
    featuredOrder: 6,
    media: {
      image: {
        src: "https://img.youtube.com/vi/otdwXqZQIYE/maxresdefault.jpg",
        alt: "Abre Coxia, série do Canal Arte1 sobre bastidores de grupos teatrais (2023)",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "otdwXqZQIYE",
        status: "available",
        checkedOn: "2026-11-09",
      },
      externalLink: null,
    },
    sourceNotes: [
      'Grafia confirmada pela contratante em 2026-11-09 e pelo título oficial do vídeo no canal Arte1: "Abre a Coxia". O slug permanece abre-coxia porque a URL já foi publicada no sitemap.',
    ],
  }),

  project({
    id: "podcast-o-caso-ultimos-passos",
    slug: "podcast-o-caso-ultimos-passos",
    title: "Podcast O Caso: Últimos Passos",
    categories: ["shows"],
    periodLabel: "2023",
    role: "Editora",
    featuredOrder: 7,
    media: {
      image: {
        src: "https://i.scdn.co/image/ab6765630000ba8a266fa5cf60b1011620463ab9",
        alt: "Capa do podcast O Caso: Últimos Passos, sobre o assassinato de Claudia Lessin Rodrigues",
        width: 640,
        height: 640,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: null,
      externalLink: {
        url: "https://open.spotify.com/show/321Zb06c2Y7cyPeSbcVTwT",
        label: "Ouvir no Spotify",
      },
    },
  }),

  project({
    id: "caravana-das-drags",
    slug: "caravana-das-drags",
    title: "Caravana das Drags",
    categories: ["tv-streaming"],
    presentationCategory: "Streaming & Reality Shows",
    periodLabel: "2022",
    role: "Editora",
    organizations: ["Amazon Prime Video"],
    media: {
      image: {
        src: "/images/projetos/caravana-das-drags.jpg",
        alt: "Ônibus rosa da Caravana das Drags atravessa a orla do Rio de Janeiro ao pôr do sol, com o Pão de Açúcar ao fundo",
        width: 1920,
        height: 1080,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "p6gZkT7PI5U",
        status: "available",
        checkedOn: "2026-10-16",
      },
      externalLink: null,
    },
    featuredOrder: 8,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "A imagem é um frame do próprio trailer vinculado (p6gZkT7PI5U), sem o letreiro de divulgação que estava antes.",
    ],
  }),

  project({
    id: "7-chances-para",
    slug: "7-chances-para",
    title: "7 Chances Para...",
    categories: ["tv-streaming"],
    presentationCategory: "Séries de TV & Streaming",
    periodLabel: "2021/2022",
    role: "Editora",
    organizations: ["HBO Max"],
    media: {
      image: {
        src: "/images/projetos/7-chances-para.jpg",
        alt: "Frame oficial da série 7 Chances Para... no Discovery Kids Brasil",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "prMOiriC3_0",
        status: "available",
        checkedOn: "2026-10-21",
      },
      externalLink: null,
    },
    featuredOrder: 9,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "Associação a HBO Max vem da biografia (individual). O bloco original associava a obra e Sem Bloqueio a HBO Max / Discovery em conjunto.",
      GROUPED_SERIES_NOTE,
    ],
  }),

  project({
    id: "do-esperar",
    slug: "do-esperar",
    title: "Do Esperar",
    categories: ["shows"],
    periodLabel: "2021",
    role: "Editora",
    associatedCredit: "Numa Ciro",
  }),

  project({
    id: "the-voice-kids",
    slug: "the-voice-kids",
    title: "The Voice Kids",
    categories: ["tv-streaming"],
    periodLabel: "2020",
    role: "Editora",
    media: {
      image: {
        src: "https://img.youtube.com/vi/V6tp7kIef1s/maxresdefault.jpg",
        alt: "The Voice Kids, reality show de talentos musicais da TV Globo",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "V6tp7kIef1s",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "jogo-de-panelas",
    slug: "jogo-de-panelas",
    title: "Jogo de Panelas",
    categories: ["tv-streaming"],
    periodLabel: "2013–2020",
    role: "Editora",
  }),

  project({
    id: "caldeirao-do-huck",
    slug: "caldeirao-do-huck",
    title: "Caldeirão do Huck",
    categories: ["tv-streaming"],
    periodLabel: "2007–2019",
    role: "Editora",
    media: {
      image: {
        src: "https://img.youtube.com/vi/-F-1P_CdulA/maxresdefault.jpg",
        alt: "Caldeirão do Huck, programa de auditório da TV Globo",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "-F-1P_CdulA",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "big-brother-brasil",
    slug: "big-brother-brasil",
    title: "Big Brother Brasil",
    categories: ["tv-streaming"],
    presentationCategory: "Reality Shows",
    periodLabel: "Edições 1, 3, 4, 5 e 13",
    role: "Editora",
    description: "Participação nas edições 1, 3, 4, 5 e 13 do Big Brother Brasil.",
    media: {
      image: {
        src: "/images/projetos/big-brother-brasil.jpg",
        alt: "Registro do Big Brother Brasil pela TV Globo",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "9vnBsXIWq4o",
        status: "available",
        checkedOn: "2026-10-16",
      },
      externalLink: null,
    },
    featuredOrder: 10,
    actionLabel: "Ver créditos",
    sourceNotes: [
      "Não informar intervalo de anos: apenas as edições foram fornecidas.",
      "Posição no catálogo: ordem editorial fixa, por não haver ano informado.",
    ],
  }),

  project({
    id: "encontro",
    slug: "encontro",
    title: "Encontro",
    categories: ["tv-streaming"],
    periodLabel: "2015/2016",
    role: "Editora",
    sourceNotes: ['Original: "Encontro e É de Casa". ' + SPLIT_NOTE],
    media: {
      image: {
        src: "https://img.youtube.com/vi/FADycjT20g0/maxresdefault.jpg",
        alt: "Encontro com Fátima Bernardes, programa de variedades da TV Globo",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "FADycjT20g0",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "e-de-casa",
    slug: "e-de-casa",
    title: "É de Casa",
    categories: ["tv-streaming"],
    periodLabel: "2015/2016",
    role: "Editora",
    sourceNotes: ['Original: "Encontro e É de Casa". ' + SPLIT_NOTE],
  }),

  project({
    id: "mercados",
    slug: "mercados",
    title: "Mercados",
    categories: ["tv-streaming"],
    periodLabel: "2015",
    role: "Editora",
  }),

  project({
    id: "a-forca-da-floresta",
    slug: "a-forca-da-floresta-povo-yawanawa",
    title: "A Força da Floresta — Povo Yawanawá",
    shortTitle: "A Força da Floresta",
    categories: ["documentarios"],
    presentationCategory: "Documentário",
    periodLabel: "2013",
    role: "Editora",
    description:
      "Direção de Sergio Raposo, com Marcelo Rosenbaum, no projeto A Gente Transforma. Exibição na Semana de Design de Milão.",
    organizations: ["+Globosat", "A Gente Transforma"],
    media: {
      image: {
        src: "/images/projetos/a-forca-da-floresta.jpg",
        alt: "Marcelo Rosenbaum atravessa a fila do povo Yawanawá em cena do documentário A Força da Floresta",
        width: 1920,
        height: 1080,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "Xrito1jMlk4",
        status: "available",
        checkedOn: "2026-11-02",
      },
      externalLink: {
        url: "https://agentetransforma.org.br/projetos/yawanawa/documentario-a-forca-da-floresta/",
        label: "Ver no A Gente Transforma",
      },
    },
    featuredOrder: 11,
    actionLabel: "Ver projeto",
    sourceNotes: [
      'A exibição na Semana de Design de Milão consta "conforme o briefing".',
      "Link de assistir enviado pela Leli: filme completo (53min), hospedado no canal do Museu A CASA; resolução de origem é 480p.",
      "A imagem da vitrine vem de outra fonte: frame do trailer oficial em 1080p (orVTptPTpM8), no canal da própria Leli, escolhida porque o vídeo linkado não produz um still nítido.",
    ],
  }),

  project({
    id: "bonitinha-mas-ordinaria",
    slug: "bonitinha-mas-ordinaria",
    title: "Bonitinha, Mas Ordinária",
    categories: ["cinema"],
    periodLabel: "2008/2013",
    role: "Editora",
    media: {
      image: {
        src: "/images/projetos/bonitinha-mas-ordinaria.jpg",
        alt: "Trailer oficial de Bonitinha, Mas Ordinária, adaptação da obra de Nelson Rodrigues",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "F3_W8K5lnGw",
        status: "available",
        checkedOn: "2026-11-02",
      },
      externalLink: null,
    },
    featuredOrder: 12,
    actionLabel: "Ver projeto",
    sourceNotes: [
      "Trailer oficial adicionado em 2026-11-02 e mantido como destaque por escolha do cliente.",
    ],
  }),

  project({
    id: "mulheres-de-aco",
    slug: "mulheres-de-aco",
    title: "Mulheres de Aço",
    categories: ["documentarios"],
    periodLabel: "2012",
    role: "Editora",
  }),

  project({
    id: "vida-de-mallandro",
    slug: "vida-de-mallandro",
    title: "Vida de Mallandro",
    categories: ["tv-streaming"],
    periodLabel: "2012",
    role: "Editora",
    sourceNotes: [
      'Original: "Vida de Mallandro e Pequenos Notáveis". ' + SPLIT_NOTE,
      'Grafia "Mallandro" preservada como fornecida; confirmar.',
    ],
  }),

  project({
    id: "pequenos-notaveis",
    slug: "pequenos-notaveis",
    title: "Pequenos Notáveis",
    categories: ["tv-streaming"],
    periodLabel: "2012",
    role: "Editora",
    sourceNotes: [
      'Original: "Vida de Mallandro e Pequenos Notáveis". ' + SPLIT_NOTE,
    ],
  }),

  project({
    id: "institucionais-lado-b",
    slug: "institucionais-lado-b",
    title: "Institucionais Lado B",
    categories: ["shows"],
    periodLabel: "2009–2011",
    role: "Editora",
  }),

  project({
    id: "arte-in-natura",
    slug: "arte-in-natura",
    title: "Arte In Natura",
    categories: ["documentarios"],
    periodLabel: "2009",
    role: "Editora",
  }),

  project({
    id: "fantastico",
    slug: "fantastico",
    title: "Fantástico",
    categories: ["tv-streaming"],
    periodLabel: "2008",
    role: "Editora",
    sourceNotes: [
      'Original: "Fantástico e Campanha Fernando Gabeira". ' + SPLIT_NOTE,
    ],
  }),

  project({
    id: "campanha-fernando-gabeira",
    slug: "campanha-fernando-gabeira",
    title: "Campanha Fernando Gabeira",
    categories: ["tv-streaming"],
    periodLabel: "2008",
    role: "Editora",
    sourceNotes: [
      'Original: "Fantástico e Campanha Fernando Gabeira". ' + SPLIT_NOTE,
    ],
  }),

  project({
    id: "banda-infierno",
    slug: "banda-infierno",
    title: "Banda Infierno",
    categories: ["shows"],
    periodLabel: "2006",
    role: "Editora",
  }),

  project({
    id: "avassaladoras-a-serie",
    slug: "avassaladoras-a-serie",
    title: "Avassaladoras – A Série",
    categories: ["tv-streaming"],
    periodLabel: "2006",
    role: "Editora",
  }),

  project({
    id: "didi-o-cacador-de-tesouros",
    slug: "didi-o-cacador-de-tesouros",
    title: "Didi, o Caçador de Tesouros",
    categories: ["cinema"],
    periodLabel: "2006",
    role: "Editora",
  }),

  project({
    id: "no-deborah-colker",
    slug: "no-deborah-colker",
    title: "Nó",
    categories: ["raizes"],
    periodLabel: "2005",
    role: ROLE_ROOTS,
    associatedCredit: "Deborah Colker",
    sourceNotes: [ROOTS_NOTE],
    media: {
      image: {
        src: "https://img.youtube.com/vi/-yXCUvtc7ks/sddefault.jpg",
        alt: "Nó, espetáculo da Companhia de Dança Deborah Colker (2005)",
        width: 640,
        height: 480,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "-yXCUvtc7ks",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "faixa-de-areia",
    slug: "faixa-de-areia",
    title: "Faixa de Areia",
    categories: ["documentarios"],
    periodLabel: "2004",
    role: "Editora",
    featuredOrder: 13,
    media: {
      image: {
        src: "/images/projetos/faixa-de-areia-cartaz.jpg",
        alt: "Cartaz de Faixa de Areia, documentário de Daniela Kallmann e Flávia Lins e Silva (2004)",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "I9OZfBFA6u4",
        status: "available",
        checkedOn: "2026-12-28",
      },
      externalLink: null,
    },
  }),

  project({
    id: "xuxa-e-o-tesouro-da-cidade-perdida",
    slug: "xuxa-e-o-tesouro-da-cidade-perdida",
    title: "Xuxa e o Tesouro da Cidade Perdida",
    categories: ["cinema"],
    periodLabel: "2004",
    role: "Editora",
    featuredOrder: 14,
    media: {
      image: {
        src: "https://img.youtube.com/vi/4BkY6MOGnB4/maxresdefault.jpg",
        alt: "Xuxa e o Tesouro da Cidade Perdida, filme com Xuxa Meneghel (2004)",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "yJSmH1xiJ-k",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "irmaos-de-fe",
    slug: "irmaos-de-fe",
    title: "Irmãos de Fé",
    categories: ["cinema"],
    periodLabel: "2004",
    role: "Editora",
    featuredOrder: 15,
    media: {
      image: {
        src: "https://img.youtube.com/vi/Lf_jq6EjJHU/sddefault.jpg",
        alt: "Irmãos de Fé, filme com Padre Marcelo Rossi (2004)",
        width: 640,
        height: 480,
        kind: "poster",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "Lf_jq6EjJHU",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "didi-quer-ser-crianca",
    slug: "didi-quer-ser-crianca",
    title: "Didi Quer Ser Criança",
    categories: ["cinema"],
    periodLabel: "2004",
    role: "Editora",
    featuredOrder: 16,
    media: {
      image: {
        src: "https://img.youtube.com/vi/lbhPXV8RMZs/maxresdefault.jpg",
        alt: "Didi Quer Ser Criança, filme com Renato Aragão (2004)",
        width: 1280,
        height: 720,
        kind: "frame",
        focalPoint: "50% 50%",
      },
      video: {
        provider: "youtube",
        id: "lbhPXV8RMZs",
        status: "available",
        checkedOn: "2026-11-08",
      },
      externalLink: null,
    },
  }),

  project({
    id: "forum-social-mundial",
    slug: "forum-social-mundial",
    title: "Fórum Social Mundial",
    categories: ["documentarios"],
    periodLabel: "2001–2003",
    role: "Editora",
  }),

  project({
    id: "escritorio-globo-ny",
    slug: "escritorio-globo-ny",
    title: "Escritório Globo NY",
    kind: "experience",
    categories: ["tv-streaming"],
    periodLabel: "2003",
    sourceNotes: [
      "Experiência profissional (escritório da Globo Internacional em Nova York), não uma obra audiovisual.",
    ],
  }),

  project({
    id: "fama",
    slug: "fama",
    title: "Fama 1 e 2",
    categories: ["tv-streaming"],
    periodLabel: "2002",
    role: "Editora",
    sourceNotes: ["Agrupamento de temporadas de uma mesma produção, preservado."],
  }),

  project({
    id: "documentario-niemeyer",
    slug: "documentario-niemeyer",
    title: "Documentário Niemeyer",
    categories: ["raizes"],
    periodLabel: "2001",
    role: ROLE_ROOTS,
    organizations: ["Vídeo Filmes"],
    sourceNotes: [ROOTS_NOTE],
  }),

  project({
    id: "pantaneiros",
    slug: "pantaneiros",
    title: "Pantaneiros",
    categories: ["documentarios"],
    periodLabel: "2001",
    role: "Editora",
    associatedCredit: "Direção de José Padilha.",
  }),

  project({
    id: "gnt-fashion",
    slug: "gnt-fashion",
    title: "GNT Fashion",
    categories: ["tv-streaming"],
    periodLabel: "2000",
    role: "Editora",
  }),

  project({
    id: "trailers-orfeu-bossa-nova-oriundi-outras-historias",
    slug: "trailers-orfeu-bossa-nova-oriundi-outras-historias",
    title: "Trailers de Orfeu, Bossa Nova, Oriundi e Outras Histórias",
    categories: ["raizes"],
    periodLabel: "1999",
    role: ROLE_ROOTS,
    sourceNotes: [
      ROOTS_NOTE,
      "Assistência em trailers; não confundir com a montagem dos longas-metragens correspondentes.",
      "Mantido como um único registro, conforme fornecido. Confirmar se deve ser desmembrado em quatro trailers.",
    ],
  }),

  project({
    id: "clipe-ivete-sangalo",
    slug: "clipe-ivete-sangalo",
    title: "Clipe Ivete Sangalo",
    categories: ["raizes"],
    periodLabel: "1999",
    role: ROLE_ROOTS,
    sourceNotes: [ROOTS_NOTE],
  }),

  project({
    id: "especial-prenda-minha",
    slug: "especial-prenda-minha",
    title: "Especial Prenda Minha",
    categories: ["raizes"],
    periodLabel: "1998",
    role: ROLE_ROOTS,
    associatedCredit: "Caetano Veloso",
    sourceNotes: [ROOTS_NOTE],
  }),
];

export const portfolioData: PortfolioData = {
  identity: {
    name: "Leli Figueiredo",
    displayName: "Leli Figueiredo",
    roles: ["Montadora", "Editora Sênior", "Finalizadora"],
    organization: "Aquarela Multimídia",
    location: "Rio de Janeiro, Brasil",
  },

  institutionalBrand: {
    name: "Aquarela Multimídia",
    role: "Estrutura profissional e ilha de edição",
    location: "Jardim Botânico • Rio de Janeiro",
    logo: {
      src: "/images/aquarela-multimidia-logo.png",
      monoSrc: "/images/aquarela-multimidia-mono.png",
      alt: "Aquarela Multimídia — Estrutura Técnica de Pós-Produção",
      width: 702,
      height: 323,
    },
  },

  navigation: {
    ariaLabel: "Navegação principal",
    items: [
      { id: "obras", label: "Obras", href: "#obras" },
      { id: "sobre", label: "Sobre", href: "#sobre" },
      { id: "servicos", label: "Serviços", href: "#servicos" },
      { id: "filmografia", label: "Filmografia", href: "#filmografia" },
      { id: "contato", label: "Contato", href: "#contato" },
    ],
  },

  hero: {
    headline: "Mais de 25 anos entre o cinema, a TV e o streaming.",
    subheadline:
      "Uma trajetória em produções para TV Globo, Globo Filmes, Amazon Prime Video e cinema brasileiro.",
    reach: "Projetos no Brasil e no exterior • Presencial, híbrido ou remoto",
    disciplines: [
      "Cinema",
      "Televisão",
      "Streaming",
      "Documentários",
      "Grandes eventos",
    ],
    primaryCta: { label: "Ver obras selecionadas", href: "#obras" },
    secondaryCta: { label: "Ver filmografia completa", href: "#filmografia" },
    trajectoryCta: { label: "Conhecer minha trajetória", href: "#sobre" },
    ruler: {
      start: { year: "1998", caption: "Primeira assistência" },
      end: { year: "Presente", caption: "Novas histórias em construção" },
    },
    // Sem imagem aprovada: o hero usa composição tipográfica com textura abstrata.
    image: null,
  },

  featured: {
    title: "Obras selecionadas",
    support: "Cinema, televisão, streaming e projetos de palco.",
    initialCount: 16,
  },

  brands: {
    title: "Canais, produtoras e plataformas presentes na trajetória",
    // Nomes em texto monocromático. `logo` só deve ser preenchido com arquivo fornecido/aprovado.
    items: [
      "TV Globo",
      "Globo Filmes",
      "Amazon Prime Video",
      "HBO Max",
      "Discovery+",
      "Multishow",
      "GNT",
      "Canal Brasil",
      "SporTV",
      "TV Brasil",
      "Fina Flor Filmes",
      "Vídeo Filmes",
      "Diler & Associados",
      "A Gente Transforma",
      "Canal Azul",
      "MultiRio",
    ].map((name) => ({ name, logo: null })),
  },

  biography: {
    title: "Uma trajetória construída na ilha de edição",
    paragraphs: [
      'Trabalho com edição de imagens desde 1998, quando tive minha primeira experiência como assistente do mestre João Paulo de Carvalho — nosso eterno "Fofinho" — no especial Prenda Minha, de Caetano Veloso. Foi com ele, em projetos como os trailers de Orfeu e Bossa Nova, documentário Niemeyer, entre tantos outros, que entendi a delicadeza da nossa profissão, onde precisamos compreender que o tempo, o ritmo, e o respeito, andam juntos na criação da história que vamos contar…',
      "Mais de duas décadas depois, em 2024, tive a alegria de reencontrar Caetano Veloso, editando vídeos dos telões da histórica turnê Caetano & Bethânia. Ao longo de minha trajetória, construí uma carreira sólida e versátil, atuando como Editora Sênior na TV Globo, onde participei de programas como Big Brother Brasil, The Voice Kids, Caldeirão, Encontro e Fantástico, além de integrar a equipe do escritório da Globo Internacional em Nova York.",
      'Em 2023, durante a montagem do Documentário "Sem Bloqueio" na etapa Tóquio/Japão, acompanhei a equipe de filmagem pela urgência da entrega do episódio para TV, participando do set de filmagens, além da montagem in loco.',
      "Minha experiência também inclui longas-metragens como Marietta Baderna, Bonitinha, Mas Ordinária, Xuxa e o Tesouro da Cidade Perdida, Didi Quer ser Criança, Irmãos de Fé, além da edição de séries e realities para plataformas de streaming, como Amazon Prime, Disney+, Discovery+ e HBO Max.",
      "Graduada em Cinema, com estrutura própria de ilha de edição no Jardim Botânico, no Rio de Janeiro, por meio da Aquarela Multimídia. Trabalho com Avid Media Composer e Adobe Premiere, em projetos presenciais, híbridos ou remotos, para produtoras e clientes no Brasil e no exterior.",
    ],
    // Ferramentas e formação: vieram da linha de tags que estava no hero, onde
    // competiam com os botões. Os mesmos fatos já aparecem em prosa no parágrafo acima.
    technicalLine: [
      "Avid Media Composer",
      "Adobe Premiere",
      "Ilha própria no RJ",
      "Graduada em Cinema",
    ],
    // Trecho retirado literalmente do primeiro parágrafo.
    pullQuote:
      "o tempo, o ritmo, e o respeito, andam juntos na criação da história que vamos contar…",
    portrait: {
      src: "/images/foto-real-leli.jpg",
      alt: "Leli Figueiredo",
      width: 2386,
      height: 1792,
      kind: "frame",
      focalPoint: "50% 35%",
    },
  },

  services: {
    title: "Da construção narrativa à entrega",
    items: [
      {
        id: "cinema-documentarios",
        title: "Montagem para Cinema & Documentários",
        description:
          "Construção narrativa para longas, documentários e projetos autorais.",
      },
      {
        id: "tv",
        title: "TV & Grandes Audiências",
        description:
          "Experiência em entretenimento, variedades e formatos televisivos.",
      },
      {
        id: "reality",
        title: "Reality Shows",
        description:
          "Organização de grande volume de material, construção de personagens e edição orientada por emoção.",
      },
      {
        id: "streaming",
        title: "Streaming & Séries",
        description:
          "Projetos para plataformas digitais e produções sob demanda.",
      },
      {
        id: "finalizacao",
        title: "Finalização & Pós-Produção",
        description:
          "Controle de qualidade, acabamento técnico e entregas profissionais.",
      },
      {
        id: "palco",
        title: "Shows & Conteúdo de Palco",
        description:
          "Vídeos para apresentações ao vivo, eventos e grandes turnês.",
      },
    ],
  },

  technicalStructure: {
    title: "Estrutura técnica",
    items: [
      { label: "Ferramentas", value: "Avid Media Composer e Adobe Premiere." },
      {
        label: "Atuação",
        value: "Montagem, edição sênior e finalização.",
      },
      {
        label: "Estrutura",
        value:
          "Ilha própria através da Aquarela Multimídia, no Jardim Botânico, Rio de Janeiro.",
      },
      {
        label: "Modalidades",
        value: "Presencial, híbrida e remota, para projetos no Brasil e no exterior.",
      },
    ],
  },

  filmography: {
    title: "Filmografia e créditos",
    initialCount: 12,
    filters: [
      { id: "all", label: "Todos" },
      { id: "tv-streaming", label: "TV & Streaming" },
      { id: "cinema", label: "Cinema & Longas" },
      { id: "documentarios", label: "Documentários" },
      { id: "shows", label: "Shows, Clipes & Podcasts" },
      { id: "raizes", label: "Raízes — João Paulo de Carvalho" },
    ],
    categories: [
      { id: "tv-streaming", label: "TV & Streaming", filterLabel: "TV & Streaming" },
      { id: "cinema", label: "Cinema & Longas", filterLabel: "Cinema & Longas" },
      { id: "documentarios", label: "Documentários", filterLabel: "Documentários" },
      {
        id: "shows",
        label: "Shows, Clipes & Podcasts",
        filterLabel: "Shows, Clipes & Podcasts",
      },
      {
        id: "raizes",
        label: "Raízes",
        filterLabel: "Raízes — João Paulo de Carvalho",
      },
    ],
  },

  projects,

  contact: {
    title: "Vamos conversar sobre o seu próximo projeto?",
    text: "Montagem, edição e finalização para longas, séries, realities, documentários e projetos audiovisuais no Brasil, no exterior ou remotamente.",
    whatsapp: {
      // Apenas dígitos com código do país, ex.: "5521999999999".
      number: "5521968297772",
      message:
        "Olá, Leli! Gostaria de conversar sobre um projeto de edição e pós-produção.",
    },
    email: null,
    linkedin: {
      url: "https://www.linkedin.com/in/leli-figueiredo-28839397/",
    },
    // Verificado em 2026-11-02: YouTube oEmbed HTTP 200 (canal CSYS Plus/Cinesystem)
    // e IMDb nm1676461 = "Léli Figueiredo — Editor" (Destino, Irmãos de Fé, Bruja).
    imdb: { id: "nm1676461", approved: true },
  },

  seo: {
    title: "Leli Figueiredo | Montadora, Editora e Finalizadora • RJ",
    description:
      "Montadora, Editora Sênior e Finalizadora no Rio de Janeiro. Mais de 25 anos em TV Globo, Globo Filmes, Amazon Prime Video, HBO Max, cinema e documentários.",
    locale: "pt_BR",
    lang: "pt-BR",
    ogImageAlt: "Leli Figueiredo — Montadora, Editora Sênior e Finalizadora",
    jsonLd: {
      jobTitle: "Film and Video Editor",
      worksFor: { name: "Aquarela Multimídia", confirmed: true },
      sameAs: [],
    },
  },

  uiLabels: {
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    mobileMenuTitle: "Menu",
    headerHomeLabel: "Leli Figueiredo — início da página",
    ctaWhatsapp: "Falar sobre um projeto",
    ctaContact: "Contato",
    actions: {
      watchTrailer: "Assistir trailer",
      viewProject: "Ver projeto",
      viewCredits: "Ver créditos",
      moreFeatured: "Ver mais obras selecionadas",
      lessFeatured: "Mostrar menos obras",
      moreCredits: "Ver mais créditos",
      close: "Fechar",
      watchOnYoutube: "Abrir no YouTube",
      openFicha: "Ver ficha",
      clearSearchAndFilters: "Limpar busca e filtros",
      clearSearch: "Limpar busca",
    },
    dialog: {
      closeLabel: "Fechar ficha da obra",
      period: "Período",
      category: "Categoria",
      role: "Função",
      production: "Produção e canais",
      credit: "Crédito associado",
      description: "Sobre a obra",
      link: "Link externo",
      videoTitlePrefix: "Vídeo:",
      videoLoading: "Carregando vídeo…",
      videoError:
        "Não foi possível carregar o vídeo agora. Verifique sua conexão ou abra diretamente no YouTube.",
    },
    catalog: {
      searchLabel: "Buscar por título",
      searchPlaceholder: "Buscar por título",
      filterGroupLabel: "Filtrar por categoria",
      emptyTitle: "Nenhum crédito encontrado.",
      emptyText: "Ajuste a busca ou escolha outra categoria.",
      resultsSummary: "Exibindo {shown} de {total} créditos",
      experienceTag: "Experiência profissional",
      listLabel: "Créditos",
    },
    contact: {
      pendingNotice: "Informações de contato em atualização",
      imdbLabel: "Perfil no IMDb",
      linkedinLabel: "LinkedIn",
      emailLabel: "E-mail",
      channelsLabel: "Canais de contato",
    },
    footerLine: "Leli Figueiredo • Aquarela Multimídia • Rio de Janeiro, Brasil.",
    previewNotice: "Versão de prévia",
    backToTop: "Voltar ao topo",
    externalLinkHint: "(abre em nova aba)",
  },

  publicationChecklist: [
    {
      id: "contact-channel",
      label:
        "Fornecer WhatsApp ou outro canal real de contato (publicação final exige ao menos um).",
      blocking: true,
      status: "done",
    },
    {
      id: "domain",
      label:
        "Domínio oficial informado pela contratante em 2026-11-09: https://www.lelifigueiredo.com.br (registrado por ela na Registro.br, apontando para a Vercel). Configurado em NEXT_PUBLIC_SITE_URL na Production; ativa canonical, sitemap, Open Graph e a saída do noindex.",
      blocking: false,
      status: "done",
    },
    {
      id: "portrait-images",
      label:
        "Retrato oficial de Leli Figueiredo na ilha de edição recebido e configurado na biografia.",
      blocking: false,
      status: "done",
    },
    {
      id: "linkedin",
      label: "Fornecer a URL do LinkedIn (hoje nula e não renderizada).",
      blocking: false,
      status: "done",
    },
    {
      id: "forca-da-floresta-url",
      label: "Obter a URL de A Força da Floresta em A Gente Transforma.",
      blocking: false,
      status: "done",
    },
    {
      id: "grande-otelo",
      label:
        "Confirmar o reconhecimento relacionado ao Prêmio Grande Otelo antes de exibi-lo (hoje não exibido).",
      blocking: false,
      status: "pending",
    },
    {
      id: "trailer-imdb-verification",
      label:
        "Verificar o destino do trailer (YouTube i5uQ5QtVSGo) e do perfil IMDb nm1676461; o IMDb não pôde ser consultado automaticamente (HTTP 403).",
      blocking: false,
      status: "done",
    },
    {
      id: "reality-inedito",
      label:
        "Confirmar autorização e forma de crédito do Reality Show Inédito (hoje em on-hold e não exibido).",
      blocking: false,
      status: "pending",
    },
    {
      id: "platform-association",
      label:
        "Confirmar a associação individual de plataformas em Sem Bloqueio e 7 Chances Para... (hoje só HBO Max em 7 Chances Para..., por constar na biografia).",
      blocking: false,
      status: "pending",
    },
    {
      id: "aquarela-worksfor",
      label:
        "Vínculo com a Aquarela Multimídia configurado como estrutura profissional de suporte e ilha de edição.",
      blocking: false,
      status: "done",
    },
    {
      id: "role-normalization",
      label:
        'Padrão de função aprovado pela contratante em 2026-11-09: "Editora" em todas as obras, com exceção do grupo Raízes (assistência a João Paulo de Carvalho). Substitui as variantes "Editora Principal", "Editora Sênior de Imagens", "Editora de Imagens", "Montadora Principal" e "Edição de Vídeos / Cenas de Telão".',
      blocking: false,
      status: "done",
    },
    {
      id: "biography-verb-conflict",
      label:
        'A biografia (palavras da própria contratante) ainda diz "montadora de longas-metragens para cinema" e "Editora Sênior na TV Globo", o que hoje conflita com o crédito único "Editora" dos cards. Confirmar se o texto deve ser ajustado.',
      blocking: false,
      status: "pending",
    },
    {
      id: "abre-coxia-grafia",
      label:
        'Grafia do título resolvida em 2026-11-09: "Abre a Coxia", conforme o título oficial do vídeo no Canal Arte1 (oEmbed consultado em 2026-11-09) e a confirmação da contratante.',
      blocking: false,
      status: "done",
    },
    {
      id: "featured-order-chronology",
      label:
        "Vitrine renumerada em 2026-11-09 para seguir a mesma regra do catálogo (mais recente → mais antigo): Abre a Coxia e Podcast O Caso, de 2023, estavam nas posições 16 e 11, depois dos longas de 2004. Big Brother Brasil permanece na posição 10 por não ter ano no rótulo.",
      blocking: false,
      status: "done",
    },
  ],
};
