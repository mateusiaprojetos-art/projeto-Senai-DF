import React, { useState, useEffect } from 'react';
import robotLabImage from '../assets/images/robot_mascot_lab_1787841216555.jpg';
import {
  ArrowDown,
  Sparkles,
  Award,
  Users,
  CheckCircle2,
  Cpu,
  Zap,
  Activity,
  Compass,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface SubsystemInfo {
  id: string;
  name: string;
  tag: string;
  badge: string;
  specs: string;
  description: string;
  status: string;
}

const ROBOT_SUBSYSTEMS: SubsystemInfo[] = [
  {
    id: 'swerve',
    name: 'Swerve Drive',
    tag: 'Mecânica & Tração',
    badge: '4.8 m/s',
    specs: '4x Módulos Independentes Brushless com encoders magnéticos.',
    description: 'Translação e rotação omnidirecional simultânea com controle vetorial de alta precisão.',
    status: 'OPTIMIZED',
  },
  {
    id: 'vision',
    name: 'Visão AprilTags',
    tag: 'Software Autônomo',
    badge: '60 FPS',
    specs: 'Câmeras de alta taxa para odometria e alinhamento autônomo.',
    description: 'Algoritmos de IA que guiam o robô de forma autônoma na pontuação da arena.',
    status: 'ACTIVE',
  },
  {
    id: 'pneumatics',
    name: 'Manipulador CAN',
    tag: 'Atuação & Garra',
    badge: '120 PSI',
    specs: 'Pistões pneumáticos duplos e solenoide via barramento CAN.',
    description: 'Coleta e elevação de peças de jogo com precisão e ciclo veloz abaixo de 0.4s.',
    status: 'STANDBY',
  },
  {
    id: 'brain',
    name: 'roboRIO 2.0',
    tag: 'Automação & PID',
    badge: '50 Hz Loop',
    specs: 'Processador FPGA em tempo real com controle PID em malha fechada.',
    description: 'Coordena sensores de corrente, giroscópio de 6 eixos e telemetria por rádio.',
    status: 'ONLINE',
  },
];

export const Hero: React.FC = () => {
  const [activeSubsystem, setActiveSubsystem] = useState<SubsystemInfo>(ROBOT_SUBSYSTEMS[0]);

  // Efeito 1 & 2 — Estados da Sequência de Inicialização do Hero
  const [initPhase, setInitPhase] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 5; // Instantâneo se usuário preferir movimento reduzido
    }
    return 0;
  });
  const [showSensorLine, setShowSensorLine] = useState<boolean>(true);

  useEffect(() => {
    // Se o usuário prefere movimento reduzido, pula animações
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInitPhase(5);
      setShowSensorLine(false);
      return;
    }

    // 1. Fotografia faz fade-in suave
    const timer1 = setTimeout(() => setInitPhase(1), 50);

    // 2. Linha de sensor inicia varredura
    const timer2 = setTimeout(() => setInitPhase(2), 200);

    // 3. Após passagem do sensor (850ms), remove a linha e revela o título
    const timer3 = setTimeout(() => {
      setShowSensorLine(false);
      setInitPhase(3);
    }, 950);

    // 4. Revela subtítulo logo depois
    const timer4 = setTimeout(() => setInitPhase(4), 1200);

    // 5. Revela botão CTA e métricas por último
    const timer5 = setTimeout(() => setInitPhase(5), 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  const handleScrollToCategories = () => {
    const element = document.getElementById('categorias');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-70px)] w-full flex flex-col justify-center bg-gradient-to-b from-[#e3eff9] via-[#edf5fc] to-[#e4eef8] text-[#17212b] overflow-hidden py-6 sm:py-10 lg:py-8 border-b border-[#c9ddec]"
      aria-label="Apresentação institucional"
    >
      {/* FIRST Inspires Soft Blue Background Grid & Subtle Atmospheric Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none first-grid-pattern" aria-hidden="true">
        {/* FIRST & FRC Corner Identifiers */}
        <div className="absolute top-6 left-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest">
          + FIRST® ROBOTICS COMPETITION [SENAI_DF]
        </div>
        <div className="absolute top-6 right-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          MORE THAN ROBOTS® • THE VARSITY SPORT FOR THE MIND™
        </div>
        <div className="absolute bottom-6 left-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          TAGUATINGA DF • 120 LBS CLASS • FRC ARENA
        </div>

        {/* Ambient FIRST Blue & Soft Aqua ambient glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#0066b3]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#00a3e0]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#ed1c24]/5 rounded-full blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-2 sm:py-4 lg:py-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column: FIRST Inspires Headline & Value Prop */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Live FIRST Program Tag */}
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#e2edf7] border border-[#c9ddec] text-xs sm:text-sm font-bold tracking-wider text-[#17212b] shadow-xs transition-all duration-500 ${
                initPhase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {/* FIRST Mini Motif */}
              <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-[#0066b3]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#ed1c24]" />
                <div className="w-1.5 h-1.5 bg-[#17212b]" />
              </div>
              <span className="font-black uppercase text-[#0066b3]">FIRST® ROBOTICS</span>
              <span className="text-[#c9ddec]">•</span>
              <span className="text-[#4a5c6d] font-bold uppercase">SENAI DISTRITO FEDERAL</span>
            </div>

            {/* Main Headline (FIRST FRC Theme) */}
            <div className="space-y-4 sm:space-y-5">
              <h1
                id="hero-main-heading"
                className={`text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-black tracking-tight text-[#003b71] leading-[1.12] transition-all duration-600 ${
                  initPhase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                Robótica educacional que{' '}
                <span className="text-[#0066b3] underline decoration-[#ed1c24] decoration-4 underline-offset-4">
                  transforma o futuro
                </span>{' '}
                da indústria e dos jovens.
              </h1>
              <p
                className={`text-sm sm:text-base lg:text-lg text-[#4a5c6d] font-normal leading-relaxed max-w-2xl transition-all duration-600 ${
                  initPhase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                Engenharia de alta precisão, inteligência artificial e liderança coletiva. Os programas FIRST® no{' '}
                <strong className="text-[#17212b] font-bold">SENAI-DF e Sistema Fibra</strong> formam os talentos que impulsionam a inovação brasileira.
              </p>
            </div>

            {/* Action Buttons (FIRST Red Primary + FIRST Blue Secondary) */}
            <div
              className={`pt-1.5 flex flex-wrap items-center gap-3 transition-all duration-500 ${
                initPhase >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <button
                id="hero-cta-button"
                type="button"
                onClick={handleScrollToCategories}
                className="primary-button group inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-180 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] cursor-pointer"
              >
                <span>Conhecer os Programas</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-180" />
              </button>

              <a
                href="#equipes"
                onClick={(e) => {
                  e.preventDefault();
                  const elem = document.getElementById('equipes');
                  if (elem) {
                    elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="secondary-button group inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-5.5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-180 cursor-pointer shadow-sm hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]"
              >
                <span>Equipes FRC de Taguatinga</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-180" />
              </a>
            </div>

            {/* FIRST & Sistema Fibra Metrics Grid */}
            <div
              className={`pt-3 grid grid-cols-3 gap-2.5 sm:gap-3 border-t border-[#c9ddec] text-left max-w-lg transition-all duration-500 ${
                initPhase >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="p-3 sm:p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#c9ddec] shadow-xs hover:border-[#0066b3]/50 transition-colors">
                <div className="text-lg sm:text-xl lg:text-2xl font-black text-[#003b71]">2</div>
                <div className="text-[11px] sm:text-xs text-[#4a5c6d] font-medium mt-0.5">Equipes FRC no DF</div>
              </div>
              <div className="p-3 sm:p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#c9ddec] shadow-xs hover:border-[#0066b3]/50 transition-colors">
                <div className="text-lg sm:text-xl lg:text-2xl font-black text-[#0066b3]">Mundial</div>
                <div className="text-[11px] sm:text-xs text-[#4a5c6d] font-medium mt-0.5">Houston Championship</div>
              </div>
              <div className="p-3 sm:p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#c9ddec] shadow-xs hover:border-[#ed1c24]/50 transition-colors">
                <div className="text-lg sm:text-xl lg:text-2xl font-black text-[#ed1c24]">100%</div>
                <div className="text-[11px] sm:text-xs text-[#4a5c6d] font-medium mt-0.5">Gratuito &amp; Técnico</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Subsystem Showcase & Engineering HUD */}
          <div className="lg:col-span-5">
            <div
              className={`relative rounded-2xl bg-white/95 backdrop-blur-md border border-[#c9ddec] p-4 sm:p-5 shadow-lg space-y-3.5 transition-all duration-700 ${
                initPhase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              {/* Header with Title */}
              <div className="flex items-center justify-between pb-2.5 border-b border-[#c9ddec]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ed1c24] animate-pulse" />
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#003b71]">
                    LABORATÓRIO FRC SENAI
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#e2edf7] text-[#003b71] border border-[#c9ddec]">
                  TAGUATINGA DF
                </span>
              </div>

              {/* Central Image Showcase with Sensor Line */}
              <div className="relative h-44 sm:h-52 lg:h-52 rounded-xl overflow-hidden bg-slate-900 border border-[#c9ddec] group shadow-inner">
                <img
                  src={robotLabImage}
                  alt="Bit - Robô Mascote em laboratório de engenharia do SENAI-DF"
                  className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ${
                    initPhase >= 1 ? 'opacity-95' : 'opacity-0 scale-98'
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003b71]/90 via-transparent to-black/30" />

                {/* Linha de Sensor */}
                {showSensorLine && initPhase >= 2 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-24 pointer-events-none z-30 animate-sensor-sweep flex items-center justify-end"
                  >
                    <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#0066b3] to-[#ed1c24] relative opacity-90 shadow-sm">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ed1c24] shadow-[0_0_8px_#ed1c24]" />
                    </div>
                  </div>
                )}

                {/* Status Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#003b71] border border-white/40 flex items-center gap-1.5 shadow-sm">
                    <Activity className="w-3 h-3 text-[#0066b3]" />
                    STATUS: {activeSubsystem.status}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#ed1c24] text-white text-[11px] font-black uppercase shadow-xs">
                    FRC ARENA
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-3 right-3 z-10">
                  <div className="text-[11px] text-blue-200 uppercase font-bold tracking-wider mb-0.5">
                    {activeSubsystem.tag}
                  </div>
                  <div className="text-base sm:text-lg font-black text-white flex items-center justify-between">
                    <span>{activeSubsystem.name}</span>
                    <span className="text-xs font-bold text-white bg-[#0066b3] px-2 py-0.5 rounded border border-blue-300/30">
                      {activeSubsystem.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Subsystem Selector Buttons (2x2 Grid) */}
              <div className="grid grid-cols-2 gap-2">
                {ROBOT_SUBSYSTEMS.map((sub) => {
                  const isSelected = activeSubsystem.id === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveSubsystem(sub)}
                      className={`p-2.5 rounded-xl text-left transition-all duration-180 border cursor-pointer active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] ${
                        isSelected
                          ? 'bg-[#003b71] text-white border-[#003b71] shadow-sm font-bold'
                          : 'bg-[#edf4fa] border-[#c9ddec] text-[#17212b] hover:bg-[#e2edf7]'
                      }`}
                    >
                      <div className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-blue-200' : 'text-[#0066b3]'}`}>
                        {sub.tag}
                      </div>
                      <div className={`text-xs sm:text-sm font-black mt-0.5 ${isSelected ? 'text-white' : 'text-[#003b71]'}`}>
                        {sub.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Subsystem Specs */}
              <div className="p-3 rounded-xl bg-[#edf4fa] border border-[#c9ddec] space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-[#0066b3] font-bold text-[11px]">
                  <Cpu className="w-3 h-3 text-[#ed1c24]" />
                  <span className="uppercase tracking-wider text-[#003b71]">Especificação Técnica FRC:</span>
                </div>
                <p className="text-[#17212b] font-medium text-xs leading-snug">
                  {activeSubsystem.specs}
                </p>
                <p className="text-[#4a5c6d] text-[11px] leading-snug pt-1 border-t border-[#c9ddec]">
                  {activeSubsystem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
