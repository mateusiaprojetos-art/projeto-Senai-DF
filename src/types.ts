export interface ProgramCategory {
  id: 'fll' | 'ftc' | 'frc';
  sigla: string;
  name: string;
  ageRange: string;
  title: string;
  description: string;
  hook: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  tagColor: string;
  extendedDetails: {
    overview: string;
    learningFocus: string;
    kitAndTechnology: string;
    competitionDynamics: string;
    whoIsItFor: string;
    rolesInvolved: string[];
  };
}

export interface RoboticsTeam {
  id: 'robots-district' | 'federal-force';
  name: string;
  officialNumber: string;
  fullTag: string;
  location: string;
  affiliation: string;
  debutYear: number;
  badge: string;
  tagline: string;
  description: string;
  historyHighlights: string[];
  verifiedAwards: string[];
  instagramUrl: string;
  photos: {
    url: string;
    caption: string;
    alt: string;
  }[];
  specialties: string[];
}

export interface ImpactPillar {
  id: string;
  title: string;
  quote: string;
  description: string;
  details: string[];
  icon: string;
}

export interface SkillArea {
  name: string;
  category: 'Engenharia' | 'Estratégia' | 'Criatividade' | 'Gestão e Criatividade';
  description: string;
  activities: string[];
  icon: string;
}
