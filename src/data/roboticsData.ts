import { ProgramCategory, RoboticsTeam, ImpactPillar, SkillArea } from '../types';

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: 'fll',
    sigla: 'FLL',
    name: 'FIRST LEGO League',
    ageRange: 'Aproximadamente 5 a 16 anos',
    title: 'Do brinquedo às primeiras invenções',
    description:
      'Crianças e adolescentes investigam problemas reais, constroem soluções e programam robôs utilizando recursos educacionais da LEGO.',
    hook: 'O primeiro contato com a sensação de construir algo e fazer uma ideia ganhar movimento.',
    highlights: [
      'Criatividade',
      'Pesquisa',
      'Programação',
      'Resolução de problemas',
      'Trabalho em equipe',
    ],
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Estudantes do programa FIRST LEGO League concentrados montando e programando robô com peças educativas',
    tagColor: 'border-[#0066B3] text-[#0066B3] bg-blue-50',
    extendedDetails: {
      overview:
        'A FIRST LEGO League introduz a ciência, tecnologia, engenharia e matemática (STEM) para crianças e jovens através de um aprendizado prático e lúdico. Os participantes aprendem a pensar como cientistas e engenheiros.',
      learningFocus:
        'Desenvolvimento de raciocínio investigativo, elaboração de projeto de inovação baseado em um tema global anual e programação de missões em tapete de desafios com blocos e sensores.',
      kitAndTechnology:
        'Conjuntos LEGO® Education (SPIKE Prime / MINDSTORMS), motores inteligentes, sensores de cor, distância e giroscópio, com ambiente de programação em blocos e Python.',
      competitionDynamics:
        'As equipes são avaliadas em quatro pilares fundamentais: Core Values (Valores Fundamentais), Projeto de Inovação, Design do Robô e Desafio do Robô na mesa oficial.',
      whoIsItFor:
        'Estudantes em fase inicial de aprendizado científico que desejam transformar curiosidade em projetos reais de forma colaborativa.',
      rolesInvolved: [
        'Pesquisadores de Projeto de Inovação',
        'Programadores de Missões Autônomas',
        'Montadores e Construtores Mecânicos',
        'Apresentadores e Comunicadores',
      ],
    },
  },
  {
    id: 'ftc',
    sigla: 'FTC',
    name: 'FIRST Tech Challenge',
    ageRange: 'Aproximadamente 12 a 18 anos',
    title: 'A oficina de invenções',
    description:
      'Os alunos projetam, constroem e programam robôs para cumprir desafios em uma arena, combinando engenharia, estratégia e cooperação.',
    hook: 'A liberdade de imaginar, desenhar, construir, testar e aprimorar uma solução mecânica própria.',
    highlights: [
      'Projeto de robôs',
      'Programação',
      'Mecânica',
      'Estratégia',
      'Colaboração',
    ],
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Estudantes da equipe FIRST Tech Challenge desenvolvendo e ajustando robô com componentes mecânicos e eletrônicos em bancada',
    tagColor: 'border-[#003B71] text-[#003B71] bg-sky-50',
    extendedDetails: {
      overview:
        'No FIRST Tech Challenge, equipes de estudantes projetam, constroem e operam robôs de tamanho intermediário para competir em formato de alianças dinâmicas.',
      learningFocus:
        'Engenharia de precisão com peças metálicas reutilizáveis, CAD (desenho assistido por computador), impressão 3D, programação em Java e confecção de caderno de engenharia (Engineering Portfolio).',
      kitAndTechnology:
        'Sistemas estruturais de alumínio, servomotores industriais, sensores óticos e controladores baseados em Android com programação orientada a objetos em Java e blocos.',
      competitionDynamics:
        'Partidas emocionantes de 2 minutos e 30 segundos, divididas em período autônomo (robô age sozinho por sensores) e período teleoperado (pilotos comandam por joystick).',
      whoIsItFor:
        'Jovens que querem vivenciar a transição para engenharia prática, projeto mecânico customizado e desenvolvimento de software profissional.',
      rolesInvolved: [
        'Pilotos e Copilotos de Arena',
        'Projetistas CAD e Modelagem 3D',
        'Desenvolvedores Java e Visão Computacional',
        'Estrategistas de Aliança e Caderno de Engenharia',
      ],
    },
  },
  {
    id: 'frc',
    sigla: 'FRC',
    name: 'FIRST Robotics Competition',
    ageRange: 'Aproximadamente 14 a 18 anos',
    title: 'A Fórmula 1 da robótica',
    description:
      'Equipes desenvolvem robôs de porte industrial para competições de grande escala, trabalhando ao lado de professores, técnicos e mentores.',
    hook: 'Uma experiência intensa que aproxima os estudantes de situações reais de engenharia, liderança e gerenciamento de projetos.',
    highlights: [
      'Engenharia avançada',
      'Liderança',
      'Estratégia',
      'Gestão de projetos',
      'Trabalho sob prazos',
      'Comunicação',
    ],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Equipe do FIRST Robotics Competition ajustando robô de grande porte em bancada de testes',
    tagColor: 'border-[#ED1C24] text-[#ED1C24] bg-red-50',
    extendedDetails: {
      overview:
        'A FIRST Robotics Competition combina o rigor da ciência e da tecnologia com a emoção dos esportes de alta intensidade. É a maior e mais complexa categoria de robótica educacional do mundo.',
      learningFocus:
        'Engenharia de nível industrial com usinagem CNC, corte a laser, pneumática, eletrônica de potência, visão computacional, gestão orçamentária, marketing institucional e liderança comunitária.',
      kitAndTechnology:
        'Robôs pesando até 57 kg, alimentados por baterias de 12V de alta capacidade, motores brushless industriais, controle via roboRIO (National Instruments) e programação em Java, C++ ou LabVIEW.',
      competitionDynamics:
        'Jogos disputados em quadras de grande escala com plateia vibrante. As equipes formam alianças de 3 robôs contra 3 robôs, exigindo cooperação estratégica e rapidez de manutenção nos boxes (pits).',
      whoIsItFor:
        'Estudantes do Ensino Médio e Técnico prontos para atuar em uma simulação fiel de empresa de engenharia e tecnologia de alto desempenho.',
      rolesInvolved: [
        'Engenharia Mecânica e Pneumática',
        'Engenharia Elétrica e Chicotes de Potência',
        'Programação Autônoma e Odometria',
        'Equipe de Pit (Manutenção Rápida)',
        'Drive Team (Piloto, Operador e Técnico)',
        'Marketing, Mídias Sociais e Captação de Patrocínios',
      ],
    },
  },
];

export const TEAMS_DATA: RoboticsTeam[] = [
  {
    id: 'robots-district',
    name: "Robot’s District",
    officialNumber: '9484',
    fullTag: 'FRC #9484',
    location: 'Taguatinga, Distrito Federal',
    affiliation: 'SESI SENAI Taguatinga e Sistema Fibra',
    debutYear: 2024,
    badge: '1ª Equipe de FRC do DF',
    tagline: 'Pioneirismo, disciplina técnica e paixão pela engenharia de alto nível.',
    description:
      'Fundada em 2024 no SESI SENAI Taguatinga, a Robot’s District fez história como a primeira equipe do Distrito Federal a ingressar na FIRST Robotics Competition. Em sua trajetória de estreia, conquistou vaga e representou Brasília no FIRST Championship internacional.',
    historyHighlights: [
      'Primeira equipe do Distrito Federal na categoria FRC (FIRST Robotics Competition)',
      'Estreia histórica na temporada 2024 da FRC',
      'Participação e representação do DF no FIRST Championship internacional',
      'Formação de jovens nas áreas de mecânica de precisão, programação avançada e gestão de equipe',
    ],
    verifiedAwards: [
      'Pioneirismo FRC: 1ª Equipe do Distrito Federal na categoria',
      'Classificação e participação no FIRST Championship',
    ],
    instagramUrl: 'https://www.instagram.com/robotsdistrict/',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80',
        caption: 'Estudantes da equipe na bancada da oficina de robótica durante montagem e teste de componentes mecânicos',
        alt: 'Integrantes da equipe Robot’s District trabalhando na oficina com peças de robótica e ferramentas de precisão',
      },
      {
        url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
        caption: 'Testes de chassi e sistema de tração omnidirecional na arena de testes do laboratório',
        alt: 'Robô de competição em testes na arena com membros da equipe operando controles',
      },
      {
        url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
        caption: 'Alunos integrados na área de computação e sensores programando rotinas autônomas',
        alt: 'Equipe de software ajustando linhas de código e telemetria de sensores',
      },
    ],
    specialties: [
      'Projeto Mecânico Industrial',
      'Automação e Eletrônica',
      'Estratégia de Competição',
      'Mentoria e Formação Técnica',
    ],
  },
  {
    id: 'federal-force',
    name: 'Federal Force',
    officialNumber: '10466',
    fullTag: 'FRC #10466',
    location: 'Taguatinga, Distrito Federal',
    affiliation: 'SESI SENAI Taguatinga e Sistema Fibra',
    debutYear: 2025,
    badge: 'Rookie All-Star no FIRST Championship',
    tagline: 'Excelência técnica, impacto social e determinação em cada desafio.',
    description:
      'Vinculada ao SESI SENAI Taguatinga e ao Sistema Fibra, a Federal Force estreou na temporada 2025 com destaque internacional. A equipe foi laureada com o prestigioso Rookie All-Star Award no FIRST Championship 2025, reconhecendo sua gestão exemplar, capacidade de engenharia e disseminação da cultura STEM.',
    historyHighlights: [
      'Estreia oficial na temporada 2025 da FIRST Robotics Competition',
      'Conquista do cobiçado Rookie All-Star Award no FIRST Championship 2025',
      'Estruturação multidisciplinar com divisões dedicadas de mecânica, elétrica, programação e marketing',
      'Compromisso ativo com a inclusão de novos talentos e liderança comunitária',
    ],
    verifiedAwards: [
      'Rookie All-Star Award — FIRST Championship 2025',
      'Reconhecimento institucional de excelência para equipe estreante',
    ],
    instagramUrl: 'https://www.instagram.com/frc10466/',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1000&q=80',
        caption: 'Membros da Federal Force trabalhando juntos na montagem do chicote elétrico e fixação de atuadores',
        alt: 'Equipe reunida em bancada de eletrônica e mecânica de alta voltagem',
      },
      {
        url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Comemoração dos estudantes e mentores após validação dos testes funcionais na arena',
        alt: 'Integrantes da equipe Federal Force colaborando e celebrando avanço técnico',
      },
      {
        url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
        caption: 'Oficina de fabricação digital com usinagem e preparação de peças em corte a laser',
        alt: 'Oficina mecânica com maquinário industrial e robô em fase final de acabamento',
      },
    ],
    specialties: [
      'Design e Fabricação Digital',
      'Programação e Controle de Sensores',
      'Marketing e Comunicação Institucional',
      'Gestão de Projetos e Liderança',
    ],
  },
];

export const IMPACT_PILLARS: ImpactPillar[] = [
  {
    id: 'raciocinio-logico',
    title: 'Raciocínio lógico',
    quote: 'Aprender a analisar problemas, testar possibilidades e desenvolver soluções.',
    description:
      'Diante de desafios inéditos de engenharia, os estudantes aprendem a decompor problemas complexos em etapas gerenciáveis, criar hipóteses fundamentadas e validar ideias através do método científico.',
    details: [
      'Pensamento crítico e análise de causa-raiz',
      'Planejamento estruturado e tomada de decisão orientada a dados',
      'Capacidade de adaptação ágil sob cenários imprevistos',
    ],
    icon: 'Cpu',
  },
  {
    id: 'lideranca',
    title: 'Liderança',
    quote: 'Tomar decisões, assumir responsabilidades e aprender com cada desafio.',
    description:
      'A robótica coloca os alunos em posições de protagonismo real. Cada jovem vivencia a responsabilidade de coordenar cronogramas, orientar colegas, lidar com a pressão de tempo e celebrar conquistas coletivas.',
    details: [
      'Gestão responsável de recursos e prazos',
      'Comunicação assertiva e escuta ativa',
      'Resiliência e maturidade perante erros e acertos',
    ],
    icon: 'Compass',
  },
  {
    id: 'trabalho-em-equipe',
    title: 'Trabalho em equipe',
    quote: 'Combinar diferentes habilidades para alcançar um objetivo em comum.',
    description:
      'Nenhum robô de competição é construído por uma pessoa só. O sucesso de uma temporada nasce da sintonia harmoniosa entre quem projeta, quem programa, quem organiza e quem comunica.',
    details: [
      'Cooperação mútua (Gracious Professionalism)',
      'Respeito à diversidade de talentos e opiniões',
      'Espírito de aliança e ajuda mútua entre equipes',
    ],
    icon: 'Users2',
  },
];

export const SKILL_AREAS: SkillArea[] = [
  {
    name: 'Mecânica e Estrutura',
    category: 'Engenharia',
    description: 'Projetar chassis, braços articulados, sistemas de engrenagens e mecanismos de tração.',
    activities: ['Corte e usinagem', 'Montagem estrutural', 'Pneumática e redutores'],
    icon: 'Wrench',
  },
  {
    name: 'Eletrônica e Sensores',
    category: 'Engenharia',
    description: 'Montar chicotes elétricos, sistemas de distribuição de energia e sensores giroscópicos.',
    activities: ['Circuitos e painel elétrico', 'Sensores de linha e distância', 'Segurança de baterias'],
    icon: 'Zap',
  },
  {
    name: 'Programação e IA',
    category: 'Engenharia',
    description: 'Desenvolver código em Java/Python para movimentação autônoma, visão e teleoperação.',
    activities: ['Algoritmos de controle (PID)', 'Visão computacional', 'Programação de joystick'],
    icon: 'Code2',
  },
  {
    name: 'Design e Modelagem 3D',
    category: 'Criatividade',
    description: 'Criar modelos tridimensionais no computador (CAD) antes de qualquer peça ser cortada.',
    activities: ['Softwares CAD profissionais', 'Impressão 3D e prototipagem', 'Ergonomia do robô'],
    icon: 'Box',
  },
  {
    name: 'Estratégia e Scouting',
    category: 'Estratégia',
    description: 'Analisar regras do jogo, coletar dados das partidas e planejar táticas de aliança.',
    activities: ['Análise de dados de jogo', 'Planejamento tático de arena', 'Comunicação entre alianças'],
    icon: 'Target',
  },
  {
    name: 'Comunicação e Marketing',
    category: 'Gestão e Criatividade',
    description: 'Registrar a história da equipe em fotos, vídeos, redes sociais e identidade visual.',
    activities: ['Produção audiovisual', 'Gestão de redes sociais', 'Design gráfico e uniformes'],
    icon: 'Megaphone',
  },
];
