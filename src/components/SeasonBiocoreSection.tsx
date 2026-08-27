import React, { useState } from 'react';
import {
  Leaf,
  Trees,
  Cpu,
  Compass,
  Calendar,
  Sparkles,
  Award,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Radio,
  Layers,
  CheckCircle2,
} from 'lucide-react';

interface BiocoreMission {
  id: string;
  title: string;
  category: string;
  points: string;
  objective: string;
  techChallenge: string;
  robotMechanism: string;
}

const BIOCORE_MISSIONS: BiocoreMission[] = [
  {
    id: 'canopy-harvest',
    title: 'Coleta no Dossel Florestal (Canopy Extraction)',
    category: 'Mecânica e Elevação',
    points: 'Pontuação Alta (Teleoperado)',
    objective:
      'Alcançar estruturas elevadas simulando o estrato superior do dossel florestal para coletar e separar cápsulas de bioamostras sem danificar a infraestrutura.',
    techChallenge:
      'Mecanismos de extensão telescópica veloz com atuadores leves em fibra e sistema de fixação estável em balanço.',
    robotMechanism: 'Braço pantográfico com garras de silicone biomiméticas e acionamento pneumático.',
  },
  {
    id: 'sensor-grid',
    title: 'Posicionamento da Malha de Sensores (Eco-Telemetry)',
    category: 'Software Autônomo & Visão',
    points: 'Pontuação Autônoma (15s Iniciais)',
    objective:
      'Navegar de forma 100% autônoma pelo tapete de obstáculos e ancorar micro-sensores nas estações ecológicas da arena.',
    techChallenge:
      'Odometria precisa com fusão de sensores giroscópicos e detecção de marcadores óticos mesmo sob variações de iluminação.',
    robotMechanism: 'Tração Swerve Drive com 4 módulos independentes guiados por visão AprilTag.',
  },
  {
    id: 'biomass-routing',
    title: 'Triagem de Biomassa e Energia Limpa',
    category: 'Estratégia & Ciclagem',
    points: 'Multiplicador de Aliança',
    objective:
      'Coletar cilindros de biomassa do solo, realizar triagem por tamanho/cor e direcionar para os bio-reatores centrais em tempo recorde.',
    techChallenge:
      'Taxa de ciclo inferior a 3.5 segundos entre coleta, indexação interna e ejeção controlada.',
    robotMechanism: 'Intake rotativo horizontal com esteira transportadora e sensor ótico de cor.',
  },
  {
    id: 'canopy-climb',
    title: 'Ascensão ao Dossel (Endgame Climber)',
    category: 'Engenharia Estrutural',
    points: 'Pontuação Máxima de Endgame',
    objective:
      'Elevar o robô de 55 kg completamente do chão, ancorando-se nas barras do dossel nos 20 segundos finais da partida.',
    techChallenge:
      'Suportar impacto dinâmico e manter travamento mecânico passivo garantindo que o robô não caia após o corte de energia.',
    robotMechanism: 'Guincho duplo com gancho em liga de titânio e catraca de travamento anti-retorno.',
  },
];

const TIMELINE_STEPS = [
  {
    stage: 'Janeiro 2027',
    event: 'Kickoff Global FIRST® BIOCORE / CANOPY',
    desc: 'Lançamento mundial da arena, regras oficiais do jogo e início oficial do período de construção.',
  },
  {
    stage: 'Janeiro - Fevereiro 2027',
    event: 'Build Season Intensiva (6 Semanas)',
    desc: 'Projeto em CAD, simulação computacional, corte a laser, usinagem CNC e montagem dos robôs no SESI SENAI Taguatinga.',
  },
  {
    stage: 'Março 2027',
    event: 'Etapas Regionais & Festival SESI de Robótica',
    desc: 'Confrontos de alianças na arena com as equipes #9484 Robot’s District e #10466 Federal Force.',
  },
  {
    stage: 'Abril 2027',
    event: 'FIRST Championship — Houston, Texas',
    desc: 'O ápice da temporada mundial reunindo as melhores equipes de engenharia do planeta.',
  },
];

export const SeasonBiocoreSection: React.FC = () => {
  const [activeMission, setActiveMission] = useState<BiocoreMission>(BIOCORE_MISSIONS[0]);

  return (
    <section
      id="temporada-biocore"
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden border-y border-[#c9ddec] bg-gradient-to-b from-[#e4f0f7] via-[#ebf4fa] to-[#e2edf6]"
      aria-label="Temporada 2026–2027 BIOCORE CANOPY"
    >
      {/* Background Bio-Texture and Soft Blue Ambient Accents */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-40" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0, 102, 179, 0.15) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
        {/* Soft Organic Gradients in BIOCORE and Soft Blue Palette */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: 'var(--biocore-lime)' }}
        />
        <div
          className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: '#0066b3' }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: 'var(--biocore-blue)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Badge & Title */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
          {/* Seasonal Theme Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xs border"
            style={{
              backgroundColor: 'var(--biocore-green-dark)',
              color: 'var(--biocore-lime)',
              borderColor: 'var(--biocore-green)',
            }}
          >
            <Leaf className="w-3.5 h-3.5" style={{ color: 'var(--biocore-lime)' }} />
            <span>TEMPORADA OFICIAL 2026–2027 • FIRST® SEASON</span>
          </div>

          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight"
            style={{ color: 'var(--biocore-green-dark)' }}
          >
            BIOCORE / CANOPY
            <span
              className="block text-lg sm:text-xl font-bold mt-1"
              style={{ color: 'var(--biocore-earth)' }}
            >
              Bioengenharia, Sustentabilidade e Robótica de Preservação
            </span>
          </h2>

          <p
            className="text-sm sm:text-base leading-relaxed font-normal"
            style={{ color: 'var(--biocore-green-dark)' }}
          >
            A cada ano, a FIRST® propõe um novo desafio temático global. Na temporada <strong>2026–2027</strong>, as arenas de robótica se transformam em ecossistemas de inovação inspirados nos biomas terrestres e na exploração tecnológica da copa das florestas (Canopy), unindo automação avançada, preservação e inteligência ecológica.
          </p>
        </div>

        {/* 3 Main Pillars of BIOCORE / CANOPY Season */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-16">
          {/* Card 1: Desafio Ecológico */}
          <div
            className="p-6 rounded-2xl border shadow-sm transition-all duration-200 hover:-translate-y-1"
            style={{
              backgroundColor: '#ffffff',
              borderColor: 'rgba(79, 127, 82, 0.25)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-xs"
              style={{ backgroundColor: 'var(--biocore-green-dark)', color: 'var(--biocore-lime)' }}
            >
              <Trees className="w-6 h-6" />
            </div>
            <h3
              className="text-base sm:text-lg font-black mb-2"
              style={{ color: 'var(--biocore-green-dark)' }}
            >
              Exploração do Dossel (Canopy)
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--first-text-secondary)' }}>
              Projetar robôs capazes de coletar dados e amostras em estruturas verticais complexas, simulando a atuação de cientistas na copa das árvores de florestas tropicais.
            </p>
          </div>

          {/* Card 2: Engenharia Sustentável */}
          <div
            className="p-6 rounded-2xl border shadow-sm transition-all duration-200 hover:-translate-y-1"
            style={{
              backgroundColor: '#ffffff',
              borderColor: 'rgba(79, 127, 82, 0.25)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-xs"
              style={{ backgroundColor: 'var(--biocore-earth)', color: '#ffffff' }}
            >
              <Cpu className="w-6 h-6" />
            </div>
            <h3
              className="text-base sm:text-lg font-black mb-2"
              style={{ color: 'var(--biocore-green-dark)' }}
            >
              Robótica de Baixo Impacto
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--first-text-secondary)' }}>
              Uso de materiais recicláveis, eficiência energética rigorosa e otimização de ciclos de bateria de 12V para máxima autonomia nas partidas de alta demanda.
            </p>
          </div>

          {/* Card 3: Autonomia & Sensores */}
          <div
            className="p-6 rounded-2xl border shadow-sm transition-all duration-200 hover:-translate-y-1"
            style={{
              backgroundColor: '#ffffff',
              borderColor: 'rgba(79, 127, 82, 0.25)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-xs"
              style={{ backgroundColor: 'var(--biocore-blue)', color: '#ffffff' }}
            >
              <Zap className="w-6 h-6" />
            </div>
            <h3
              className="text-base sm:text-lg font-black mb-2"
              style={{ color: 'var(--biocore-green-dark)' }}
            >
              Sensores de Bio-Telemetria
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--first-text-secondary)' }}>
              Integração de visão computacional, odometria com encoders magnéticos e comunicação em malha de rádio para tomada de decisões táticas em milissegundos.
            </p>
          </div>
        </div>

        {/* Interactive Mission Showcase */}
        <div
          className="rounded-3xl border p-6 sm:p-8 lg:p-10 shadow-lg mb-12 sm:mb-16"
          style={{
            backgroundColor: '#ffffff',
            borderColor: 'rgba(35, 79, 61, 0.2)',
          }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-[#dce3e8]">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider text-white"
                  style={{ backgroundColor: 'var(--biocore-green-dark)' }}
                >
                  Arena de Competição
                </span>
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--biocore-earth)' }}
                >
                  Desafios Técnicos BIOCORE
                </span>
              </div>
              <h3
                className="text-xl sm:text-2xl font-black mt-2"
                style={{ color: 'var(--biocore-green-dark)' }}
              >
                Missões Oficiais &amp; Soluções de Engenharia
              </h3>
            </div>
            <div className="text-xs font-medium text-slate-500">
              Clique nas missões para inspecionar os mecanismos desenvolvidos no SENAI-DF
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
            {/* Missions Selector List (Left Column) */}
            <div className="lg:col-span-5 space-y-2.5">
              {BIOCORE_MISSIONS.map((mission) => {
                const isSelected = activeMission.id === mission.id;
                return (
                  <button
                    key={mission.id}
                    onClick={() => setActiveMission(mission)}
                    className="w-full text-left p-4 rounded-xl border transition-all duration-180 cursor-pointer focus:outline-none focus-visible:ring-2"
                    style={{
                      backgroundColor: isSelected ? 'var(--biocore-green-dark)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--first-text)',
                      borderColor: isSelected ? 'var(--biocore-green-dark)' : 'var(--first-border)',
                      boxShadow: isSelected ? '0 4px 12px rgba(35, 79, 61, 0.18)' : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: isSelected ? 'rgba(168, 201, 95, 0.25)' : 'var(--first-surface)',
                          color: isSelected ? 'var(--biocore-lime)' : 'var(--first-blue)',
                        }}
                      >
                        {mission.category}
                      </span>
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: isSelected ? 'var(--biocore-lime)' : 'var(--biocore-earth)' }}
                      >
                        {mission.points}
                      </span>
                    </div>
                    <div
                      className="text-sm font-black mt-2"
                      style={{ color: isSelected ? '#ffffff' : 'var(--biocore-green-dark)' }}
                    >
                      {mission.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mission Detail Inspector (Right Column) */}
            <div
              className="lg:col-span-7 p-6 rounded-2xl border space-y-4"
              style={{
                backgroundColor: 'var(--first-background)',
                borderColor: 'var(--first-border)',
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#dce3e8]">
                <div>
                  <span
                    className="text-[11px] font-black uppercase tracking-wider"
                    style={{ color: 'var(--biocore-green)' }}
                  >
                    {activeMission.category}
                  </span>
                  <h4
                    className="text-lg font-black mt-0.5"
                    style={{ color: 'var(--biocore-green-dark)' }}
                  >
                    {activeMission.title}
                  </h4>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-xs"
                  style={{ backgroundColor: 'var(--biocore-earth)' }}
                >
                  {activeMission.points}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <strong className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1">
                    Objetivo de Jogo na Arena:
                  </strong>
                  <p className="text-slate-600 leading-relaxed font-normal">
                    {activeMission.objective}
                  </p>
                </div>

                <div
                  className="p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: 'var(--first-border)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mb-1" style={{ color: 'var(--biocore-green-dark)' }}>
                    <Cpu className="w-4 h-4" style={{ color: 'var(--biocore-green)' }} />
                    Desafio de Engenharia:
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {activeMission.techChallenge}
                  </p>
                </div>

                <div
                  className="p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: 'rgba(79, 127, 82, 0.08)',
                    borderColor: 'rgba(79, 127, 82, 0.2)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider mb-1" style={{ color: 'var(--biocore-green-dark)' }}>
                    <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--biocore-green)' }} />
                    Mecanismo Desenvolvido no SESI SENAI Taguatinga:
                  </div>
                  <p className="text-slate-800 font-semibold leading-relaxed">
                    {activeMission.robotMechanism}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Season Roadmap / Timeline */}
        <div
          className="rounded-3xl p-6 sm:p-8 border shadow-md"
          style={{
            backgroundColor: 'var(--biocore-green-dark)',
            color: '#ffffff',
            borderColor: 'var(--biocore-green)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-white/15">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" style={{ color: 'var(--biocore-lime)' }} />
              <h3 className="text-lg sm:text-xl font-black text-white">
                Linha do Tempo da Temporada 2026–2027
              </h3>
            </div>
            <span
              className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md"
              style={{ backgroundColor: 'rgba(168, 201, 95, 0.2)', color: 'var(--biocore-lime)' }}
            >
              Ciclo Oficial de Engenharia
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE_STEPS.map((step, idx) => (
              <div key={idx} className="relative space-y-2 border-l-2 pl-4" style={{ borderColor: 'var(--biocore-lime)' }}>
                <span
                  className="text-[11px] font-black uppercase tracking-widest block"
                  style={{ color: 'var(--biocore-lime)' }}
                >
                  {step.stage}
                </span>
                <h4 className="text-sm font-bold text-white leading-snug">
                  {step.event}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
