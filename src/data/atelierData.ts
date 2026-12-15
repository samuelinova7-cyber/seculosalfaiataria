export type LookbookCategory =
  | 'Todos'
  | 'Noivos & Gala'
  | 'Época & Temáticos'
  | 'Casual de Luxo & Sobretudos';

export interface SpecialtyItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface LookbookPiece {
  id: string;
  title: string;
  category: Exclude<LookbookCategory, 'Todos'>;
  cutStyle: string;
  inspiration: string;
  fabric: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ExperienceStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface ClientReview {
  id: string;
  name: string;
  occasion: string;
  quote: string;
  rating: number;
  dateLabel: string;
}

export const BRAND_INFO = {
  name: 'Séculos Alfaiataria',
  clubTag: "Men's Club",
  city: 'Curitiba – PR',
  logoUrl:
    'https://res.cloudinary.com/oqklfye9/image/upload/v1797357092/WhatsApp_Image_2026-12-15_at_12.55.33_PM_3.jpg',
  address: 'R. Francisco Derosso, 5710 – Alto Boqueirão, Curitiba – PR',
  cep: 'CEP 81770-180',
  venueNote: 'Localizado em: Glam Moda Festa',
  phoneDisplay: '+55 (41) 99755-1250',
  whatsappNumber: '5541997551250',
  hours: 'Atendimento com hora marcada · Funcionamento regular até as 18h',
  googleRating: '4,8',
  googleReviewCount: '575',
  instagramFollowers: '34,4 mil',
  instagramHandle: '@seculosalfaiataria',
  instagramUrl: 'https://www.instagram.com/seculosalfaiataria/',
  threadsUrl: 'https://www.threads.net/@seculosalfaiataria',
  tiktokHandle: '@sculos.alfaiatari',
  tiktokUrl: 'https://www.tiktok.com/@sculos.alfaiatari',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Francisco+Derosso+5710+Alto+Boqueirao+Curitiba+PR+81770-180',
  googleReviewUrl:
    'https://www.google.com/search?q=S%C3%A9culos+Alfaiataria+Curitiba+avaliar',
};

export const MEDIA_VIDEOS = {
  hero: 'https://res.cloudinary.com/oqklfye9/video/upload/v1797356947/Generate_professional_anime_image_cc9b1045.mp4',
  aboveSuits:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797356947/Animate_image_highlighting_phrase_c83694c5.mp4',
  aboveLookbook:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797376169/SnapInsta.to_AQNBF0ozS5EpMahC8u0f1XlVtSoVbidIkEpxdYxm_Z0vwMNYK3v9hiJzPmPk1WPR07ydRo5drc4xk_otz-NupO4ER0TNtkM7iewHP6Q.mp4',
  meetBespoke:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797356946/Needles_sewing_scenes_fe27f472.mp4',
  belowSuits:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797356947/Animating_image_showing_costumes_fa51c6f3.mp4',
  locationStreet:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797356946/Edit_image_street_name_duplicate_7b0fee9b.mp4',
  googleReview:
    'https://res.cloudinary.com/oqklfye9/video/upload/v1797356946/coloque_nota_5_e_anime_6acb0419.mp4',
};

export interface InstagramReelItem {
  id: string;
  title: string;
  caption: string;
  videoUrl: string;
  poster: string;
}

export const INSTAGRAM_REELS: InstagramReelItem[] = [
  {
    id: 'reel-1',
    title: 'Bastidores Men’s Club',
    caption: 'Corte autoral e caimento exclusivo em Curitiba',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376173/SnapInsta.to_AQMe6RimxeKSh91vmq6GKWI50QYqOH1cUzFtYFQ6BDF44lp_wdSR-IRWBFSDvnQtsZNMILiGj4zc_sh5BdsZSOZvob7dHDPoYJW_Tgk.mp4',
    poster: '/src/assets/images/lookbook_noivos_gala_1797294837341.jpg',
  },
  {
    id: 'reel-2',
    title: 'Noivos & Gala',
    caption: 'Smokings e costumes transpassados sob medida',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376189/SnapInsta.to_AQPus9UGmcwfPbGINDADZe3h0eCGiYP-fLPOEEWe-pIbrr2D5L0ipVvsnTU54B23dmZXsz6ZUD1WclooWwRaSJs_lEvKqQKAOWHXGq3iwQ.mp4',
    poster: '/src/assets/images/hero_bespoke_atelier_1797294837394.jpg',
  },
  {
    id: 'reel-3',
    title: 'Estética Cinematográfica',
    caption: 'Peaky Blinders, Kingsman e trajes de época',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376159/SnapInsta.to_AQOeEu8U_jDBBGYcvr29d5qwKIfYjw6q3S9vF1fdMYHjUpwnusyRLeNHEctzTOWU59-JUdTTFzjxaLabBKBE9v0Brwe36ifDzpmWl48.mp4',
    poster: '/src/assets/images/lookbook_epoca_tematico_1797294836968.jpg',
  },
  {
    id: 'reel-4',
    title: 'Detalhes & Aviamentos',
    caption: 'Botões, lapelas e forros personalizados',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376159/SnapInsta.to_AQMjXNAQEwwlMtyO4LT5l2hF-RmUJRJBmhrrn_IQ7MH4oivy8pMnqikxfKjTwos_KlLJ-zm5L0JQgiXdfGNOn9WVuCS_CwdWDZLuDU0.mp4',
    poster: '/src/assets/images/atelier_experiencia_medidas_1797294838437.jpg',
  },
  {
    id: 'reel-5',
    title: 'Casual de Luxo',
    caption: 'Sobretudos e lãs nobres para o inverno',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376162/SnapInsta.to_AQMwqb4Z-2F8_jzHx_cQv4mucTGJ-DIxLQ_EK7cARhCU6UL-UpM6u-XZ8ALgqZpXL_CBQRnrkBhY7bpaT-E3pr_MGH3JayHRD2Q5DjE.mp4',
    poster: '/src/assets/images/lookbook_casual_sobretudo_1797294837507.jpg',
  },
  {
    id: 'reel-6',
    title: 'Identidade & Rock',
    caption: 'Peças autorais que fogem do óbvio',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376166/SnapInsta.to_AQOsJMTyoQvqPeoUpRMjR8rgkpeR0J4lIUlfm-OJrv0JRqDDsgVPUKTezaVmFD1kyVOTYYIjRMCvBXipwREuhpBdKI72FwAH-rJQNjY.mp4',
    poster: '/src/assets/images/lookbook_autoral_moto_1797294837424.jpg',
  },
  {
    id: 'reel-7',
    title: 'Provas com Hora Marcada',
    caption: 'Experiência exclusiva no Alto Boqueirão',
    videoUrl:
      'https://res.cloudinary.com/oqklfye9/video/upload/v1797376157/SnapInsta.to_AQNe3qn9Jvw6AqCmYLUtut50SNxhgKEUioANa1-xxnckXkuAU3xawKIkxDd_YaUZXaYDnc-JdvhraLPnY6_E_CN0qcCdyVwVxVbSdSI.mp4',
    poster: '/src/assets/images/lookbook_noivos_gala_1797294837341.jpg',
  },
];

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_bespoke_atelier_1797294837394.jpg',
  alt: 'Interior do ateliê da Séculos Alfaiataria com costume transpassado cinza chumbo sob medida e mesa de corte em madeira nobre',
};

export const SPECIALTIES: SpecialtyItem[] = [
  {
    index: '01',
    title: 'Alfaiataria Formal & Eventos',
    subtitle: 'Ternos, smokings, transpassados e lãs nobres',
    description:
      'Construção integral sob medida para noivos, padrinhos, executivos e eventos de gala. Modelagem exclusiva que respeita a postura e valoriza o caimento sem rigidez.',
    highlights: [
      'Ternos e costumes de dois ou três botões',
      'Smokings com lapela em cetim ou gorgorão',
      'Trajes transpassados de seis botões e casacos de lã fria',
    ],
    image: '/src/assets/images/lookbook_noivos_gala_1797294837341.jpg',
    imageAlt: 'Noivo vestindo smoking preto sob medida com lapela bico e gravata borboleta',
  },
  {
    index: '02',
    title: 'Trajes Temáticos & de Época',
    subtitle: 'Cinema, música, motoclubes e estética histórica',
    description:
      'Criações autorais que fogem do óbvio. Desenvolvemos peças com referências diretas de Bridgerton, Peaky Blinders, Kingsman e Sons of Anarchy, além de bailes de máscaras e casamentos temáticos.',
    highlights: [
      'Tweed espinha de peixe, coletes estruturados e correntes',
      'Casacas regenciais, golas padre e veludos jacquard',
      'Alfaiataria rock e detalhes sob encomenda para motoclubes',
    ],
    image: '/src/assets/images/lookbook_epoca_tematico_1797294836968.jpg',
    imageAlt: 'Cavalheiro em traje de três peças em tweed escuro inspirado nos anos 1920',
  },
  {
    index: '03',
    title: 'Ajustes & Customização Fina',
    subtitle: 'Precisão anatômica e assinatura em cada detalhe',
    description:
      'Acabamento artesanal em peças do seu acervo ou criações exclusivas. Do alinhamento de ombros e mangas à substituição de forros, botões de chifre e bordados internos.',
    highlights: [
      'Ajuste milimétrico de ombros, cintura e comprimento',
      'Troca de forros internos por estampas autorais',
      'Personalização de lapelas, bolsos e punhos funcionais',
    ],
    image: '/src/assets/images/atelier_experiencia_medidas_1797294838437.jpg',
    imageAlt: 'Mãos do alfaiate medindo tecido de lã azul marinho com fita métrica e tesoura de latão',
  },
];

export const LOOKBOOK_PIECES: LookbookPiece[] = [
  {
    id: 'gala-smoking-bico',
    title: 'Smoking Noite de Gala',
    category: 'Noivos & Gala',
    cutStyle: 'Corte Clássico Estruturado',
    inspiration: 'Kingsman · Alta Costura Noturna',
    fabric: 'Lã Fria Super 130s & Cetim de Seda',
    description:
      'Paletó preto profundo com lapela bico em cetim fosco, ombreira natural e calça com galão lateral acetinado para casamentos noturnos.',
    image: '/src/assets/images/lookbook_noivos_gala_1797294837341.jpg',
    imageAlt: 'Traje smoking preto sob medida para noivos e noites de gala',
  },
  {
    id: 'gala-transpassado-atelier',
    title: 'Costume Transpassado Men’s Club',
    category: 'Noivos & Gala',
    cutStyle: 'Transpassado 6×2',
    inspiration: 'Savile Row · Alfaiataria Executiva',
    fabric: 'Lã Inglesa Chumbo 310g',
    description:
      'Peça emblemática do ateliê com lapela ampla em ponta, botões em chifre escurecido e cintura marcada com caimento impecável.',
    image: '/src/assets/images/hero_bespoke_atelier_1797294837394.jpg',
    imageAlt: 'Costume transpassado cinza chumbo exibido em manequim no ateliê',
  },
  {
    id: 'epoca-birmingham-tweed',
    title: 'Conjunto Birmingham 1920',
    category: 'Época & Temáticos',
    cutStyle: 'Três Peças com Sobretudo',
    inspiration: 'Peaky Blinders · Anos 1920',
    fabric: 'Tweed Espinha de Peixe Grafite',
    description:
      'Paletó e colete em lã rústica encorpada, colarinho club arredondado, corrente de relógio em latão envelhecido e sobretudo coordenado.',
    image: '/src/assets/images/lookbook_epoca_tematico_1797294836968.jpg',
    imageAlt: 'Traje de três peças em tweed com sobretudo inspirado em Peaky Blinders',
  },
  {
    id: 'epoca-jacquard-rebel',
    title: 'Blazer Jacquard & Colete Club',
    category: 'Época & Temáticos',
    cutStyle: 'Autoral Rock & Motoclube',
    inspiration: 'Sons of Anarchy · Baile de Máscaras',
    fabric: 'Jacquard Negro & Lã Riscada',
    description:
      'Criação autoral para quem exige presença marcante: blazer em jacquard texturizado sobre colete escuro com abotoamento metálico.',
    image: '/src/assets/images/lookbook_autoral_moto_1797294837424.jpg',
    imageAlt: 'Blazer masculino em jacquard preto texturizado sobre colete escuro',
  },
  {
    id: 'casual-sobretudo-espresso',
    title: 'Sobretudo Inverno Curitibano',
    category: 'Casual de Luxo & Sobretudos',
    cutStyle: 'Longo Estruturado 7/8',
    inspiration: 'Casual de Luxo · Arquitetura Urbana',
    fabric: 'Cashmere & Lã Virgem Café Escuro',
    description:
      'Desenvolvido para o frio de Curitiba com ombro alinhado, bolso embutido e caimento fluido sobre tricôs finos e calças de pregas.',
    image: '/src/assets/images/lookbook_casual_sobretudo_1797294837507.jpg',
    imageAlt: 'Sobretudo longo em lã café escuro sobre tricô grafite e calça de alfaiataria',
  },
];

export const EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    number: '01',
    title: 'Pré-Atendimento & Briefing',
    description:
      'Tudo começa com a definição da ocasião, da data do evento e das referências estéticas — do clássico ao temático de cinema.',
    duration: 'Briefing inicial',
  },
  {
    number: '02',
    title: 'Orçamento via Google Meet',
    description:
      'Realizamos a apresentação de propostas, opções de tecidos e orçamento personalizado ao vivo por videochamada no Google Meet.',
    duration: 'Chamada online',
  },
  {
    number: '03',
    title: 'Hora Marcada no Ateliê',
    description:
      'Atendimento exclusivo e reservado no Alto Boqueirão para seleção tátil de lãs, forros, aviamentos e tomada completa de medidas.',
    duration: 'Curitiba · Presencial',
  },
  {
    number: '04',
    title: 'Provas & Entrega Final',
    description:
      'Provas intermediárias para refinar ombros, lapela e barra até atingir o caimento exato pensado para a sua postura.',
    duration: 'Acabamento bespoke',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Rafael Mendonça',
    occasion: 'Noivo · Traje Três Peças Sob Medida',
    quote:
      'Procurei a Séculos querendo fugir do terno tradicional de aluguel. O orçamento pelo Google Meet já alinhou todas as ideias e, na prova presencial, o caimento ficou impecável.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
  {
    id: 'rev-2',
    name: 'Henrique Valadares',
    occasion: 'Casamento Temático · Inspiração Peaky Blinders',
    quote:
      'A riqueza de detalhes no tweed, no colete e no forro personalizado superou tudo que eu já tinha visto em Curitiba. Atendimento sem pressa, com hora marcada.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
  {
    id: 'rev-3',
    name: 'Gustavo Lacerda',
    occasion: 'Executivo · Sobretudo & Ternos Transpassados',
    quote:
      'Fiz um sobretudo de lã e dois costumes transpassados. A consultoria de estilo e os ajustes finos transformaram a forma como eu me visto para reuniões e eventos.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
  {
    id: 'rev-4',
    name: 'Thiago Albuquerque',
    occasion: 'Noivo · Smoking Black Tie Noturno',
    quote:
      'Lapela em cetim fosco perfeita e conforto absoluto do início ao fim da festa. O atendimento reservado no Alto Boqueirão faz toda a diferença.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
  {
    id: 'rev-5',
    name: 'Marcelo Kuster',
    occasion: 'Baile de Máscaras · Casaca Regencial',
    quote:
      'Trouxe referências históricas e eles desenvolveram uma peça autoral impressionante. Costura impecável, botões exclusivos e entrega exatamente no prazo.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
  {
    id: 'rev-6',
    name: 'Eduardo & Padrinhos',
    occasion: 'Casamento · Trajes Coordenados',
    quote:
      'Alinhamos os cinco trajes via Google Meet antes mesmo de ir para as provas em Curitiba. Organização nota 10 e caimento sob medida para cada padrinho.',
    rating: 5,
    dateLabel: 'Google · Avaliado em 2026',
  },
];

export const SUIT_TYPES = [
  'Terno / Costume Sob Medida',
  'Smoking / Traje de Gala',
  'Traje Temático ou de Época',
  'Sobretudo / Casaco de Lã',
  'Ajustes & Customização',
];

export const OCCASIONS = [
  'Casamento (Noivo)',
  'Padrinho / Convidado',
  'Baile de Máscaras / Festa Temática',
  'Evento Corporativo / Gala',
  'Uso Pessoal / Motoclube',
];

export const INSPIRATION_REFS = [
  'Clássico Atemporal (Savile Row / Italiano)',
  'Peaky Blinders (Tweed & 3 Peças)',
  'Bridgerton / Estética Regencial',
  'Kingsman (Transpassado Estruturado)',
  'Sons of Anarchy / Rock & Autoral',
];
