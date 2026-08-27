import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu,
  Compass,
  Users2,
  Wrench,
  Zap,
  Code2,
  Box,
  Target,
  Megaphone,
  FolderKanban,
  CheckCircle,
} from 'lucide-react';
import { IMPACT_PILLARS, SKILL_AREAS } from '../data/roboticsData';

export const ImpactSection: React.FC = () => {
  const [hasAnimatedIcons, setHasAnimatedIcons] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      setHasAnimatedIcons(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedIcons) {
          setHasAnimatedIcons(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimatedIcons]);

  // Efeito 8 — Desenhos vetoriais minimalistas animados uma única vez
  const renderPillarGraphic = (iconName: string) => {
    if (iconName === 'Cpu') {
      // 1. Raciocínio Lógico: nós lógicos conectando-se em circuito
      return (
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8 text-[#0066b3]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Central Processor Unit */}
          <rect
            x="14"
            y="14"
            width="20"
            height="20"
            rx="3"
            className={`transition-all duration-500 ${
              hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{ transformOrigin: 'center' }}
          />
          {/* Connecting Circuit Nodes & Lines */}
          <line
            x1="24"
            y1="4"
            x2="24"
            y2="14"
            className={`transition-all duration-500 delay-100 ${
              hasAnimatedIcons ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <line
            x1="24"
            y1="34"
            x2="24"
            y2="44"
            className={`transition-all duration-500 delay-150 ${
              hasAnimatedIcons ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <line
            x1="4"
            y1="24"
            x2="14"
            y2="24"
            className={`transition-all duration-500 delay-200 ${
              hasAnimatedIcons ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <line
            x1="34"
            y1="24"
            x2="44"
            y2="24"
            className={`transition-all duration-500 delay-250 ${
              hasAnimatedIcons ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* 4 Logic Nodes */}
          <circle cx="24" cy="4" r="2.5" fill="#ed1c24" />
          <circle cx="24" cy="44" r="2.5" fill="#0066b3" />
          <circle cx="4" cy="24" r="2.5" fill="#0066b3" />
          <circle cx="44" cy="24" r="2.5" fill="#ed1c24" />
        </svg>
      );
    }

    if (iconName === 'Compass') {
      // 2. Liderança / Gracious Professionalism: bússola alinhando
      return (
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8 text-[#0066b3]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Outer Compass Ring */}
          <circle
            cx="24"
            cy="24"
            r="18"
            className={`transition-all duration-600 ${
              hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-20 scale-90'
            }`}
            style={{ transformOrigin: 'center' }}
          />
          {/* Converging Vectors to Center */}
          <path
            d="M24 10 L28 24 L24 38 L20 24 Z"
            fill="#0066b3"
            fillOpacity="0.25"
            stroke="#0066b3"
            className={`transition-all duration-600 delay-150 ${
              hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            style={{ transformOrigin: 'center' }}
          />
          {/* Focal Point */}
          <circle cx="24" cy="24" r="2.5" fill="#ed1c24" stroke="#ed1c24" />
        </svg>
      );
    }

    // 3. Trabalho em equipe: tríade harmônica convergente
    return (
      <svg
        viewBox="0 0 48 48"
        className="w-8 h-8 text-[#0066b3]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Equilateral Triad Connector Lines */}
        <path
          d="M24 10 L38 34 L10 34 Z"
          strokeDasharray="90"
          strokeDashoffset={hasAnimatedIcons ? 0 : 90}
          className="transition-all duration-700 ease-out"
        />
        {/* 3 Converging Collaborative Nodes */}
        <circle
          cx="24"
          cy="10"
          r="4"
          fill="#ed1c24"
          className={`transition-all duration-500 delay-100 ${
            hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transformOrigin: '24px 10px' }}
        />
        <circle
          cx="38"
          cy="34"
          r="4"
          fill="#0066b3"
          className={`transition-all duration-500 delay-200 ${
            hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transformOrigin: '38px 34px' }}
        />
        <circle
          cx="10"
          cy="34"
          r="4"
          fill="#0066b3"
          className={`transition-all duration-500 delay-300 ${
            hasAnimatedIcons ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{ transformOrigin: '10px 34px' }}
        />
        {/* Center Hub Indicator */}
        <circle cx="24" cy="26" r="2" fill="#003b71" />
      </svg>
    );
  };

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-4 h-4 text-[#0066b3]" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-[#0066b3]" />;
      case 'Code2':
        return <Code2 className="w-4 h-4 text-[#0066b3]" />;
      case 'Box':
        return <Box className="w-4 h-4 text-[#0066b3]" />;
      case 'Target':
        return <Target className="w-4 h-4 text-[#0066b3]" />;
      case 'Megaphone':
        return <Megaphone className="w-4 h-4 text-[#0066b3]" />;
      case 'FolderKanban':
        return <FolderKanban className="w-4 h-4 text-[#0066b3]" />;
      default:
        return <Wrench className="w-4 h-4 text-[#0066b3]" />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="impacto"
      className="scroll-mt-20 py-16 lg:py-24 bg-gradient-to-b from-[#e2edf6] via-[#edf5fc] to-[#e4eef8] text-[#17212b] relative overflow-hidden"
      aria-labelledby="impact-heading"
    >
      {/* FIRST Inspires Soft Blue Blueprint Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none first-grid-pattern" aria-hidden="true">
        <div className="absolute top-6 left-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          + FIRST® IMPACT &amp; CORE VALUES [SENAI_DF]
        </div>
        <div className="absolute bottom-6 right-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          [ GRACIOUS PROFESSIONALISM® • COOPERTITION® • STEM LEADERSHIP ]
        </div>
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-[#0066b3]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 bg-[#ed1c24]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-[#c9ddec] text-xs sm:text-sm font-bold tracking-wider text-[#17212b] shadow-xs">
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-[#0066b3]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#ed1c24]" />
              <div className="w-1.5 h-1.5 bg-[#17212b]" />
            </div>
            <span className="font-black uppercase text-[#0066b3]">IMPACTO &amp; VALORES FUNDAMENTAIS</span>
            <span className="text-[#c9ddec]">•</span>
            <span className="text-[#4a5c6d] font-bold uppercase">SENAI-DF</span>
          </div>

          <h2
            id="impact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#003b71] tracking-tight leading-tight"
          >
            Muito mais que{' '}
            <span className="text-[#0066b3] underline decoration-[#ed1c24] decoration-4 underline-offset-4">
              construir robôs
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#4a5c6d] leading-relaxed font-normal">
            A robótica educacional do SENAI-DF desenvolve a mentalidade de engenharia, a disciplina em equipe e a liderança crítica para a nova economia digital e industrial.
          </p>
        </div>

        {/* 3 Core Impact Pillars with FIRST Vector Graphics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {IMPACT_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className="rounded-2xl bg-white/95 backdrop-blur-sm border border-[#c9ddec] hover:border-[#0066b3] p-7 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Linear Icon Container */}
                <div className="w-14 h-14 rounded-xl bg-[#edf4fa] border border-[#c9ddec] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  {renderPillarGraphic(pillar.icon)}
                </div>

                {/* Pillar Title */}
                <h3 className="text-xl sm:text-2xl font-black text-[#003b71] tracking-tight">
                  {pillar.title}
                </h3>

                {/* Main Pillar Quote */}
                <p className="text-xs sm:text-sm font-medium text-[#17212b] bg-[#edf4fa] p-4 rounded-xl border-l-4 border-[#ed1c24] border border-[#c9ddec] italic shadow-xs leading-relaxed">
                  "{pillar.quote}"
                </p>
              </div>

              {/* Bullet Details */}
              <div className="pt-6 mt-6 border-t border-[#c9ddec] space-y-2.5">
                {pillar.details.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4a5c6d]">
                    <CheckCircle className="w-4 h-4 text-[#0066b3] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Multidisciplinary Roles Section (FIRST FRC Hub) */}
        <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-[#c9ddec] p-8 sm:p-12 space-y-8 shadow-xs">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-black text-[#0066b3] uppercase tracking-widest">
              <span>FORMAÇÃO COMPLETA &amp; MULTIDISCIPLINAR</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#003b71] tracking-tight">
              Existe um papel para cada perfil e vocação
            </h3>
            <p className="text-sm sm:text-base text-[#4a5c6d] leading-relaxed font-normal">
              As equipes de robótica operam com estrutura profissional semelhante à indústria 4.0. Cada área técnica e de gestão se complementa:
            </p>
          </div>

          {/* Grid of Skill Areas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_AREAS.map((skill, index) => (
              <div
                key={index}
                className="bg-[#edf4fa] border border-[#c9ddec] hover:border-[#0066b3] rounded-xl p-6 shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#c9ddec] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {getSkillIcon(skill.icon)}
                    </div>
                    <div>
                      <h4 className="text-base font-black text-[#003b71]">{skill.name}</h4>
                      <span className="text-[11px] text-[#0066b3] uppercase font-bold tracking-wider block">
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4a5c6d] leading-relaxed mb-4 font-normal">
                    {skill.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#c9ddec]">
                  {skill.activities.map((act, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-semibold bg-white text-[#003b71] px-2.5 py-1 rounded-md border border-[#c9ddec]"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Metodology Banner */}
          <div className="pt-6 border-t border-[#c9ddec] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4a5c6d]">
            <span>
              Valores Oficiais FIRST®: <strong className="text-[#003b71] font-bold">Gracious Professionalism®</strong> e <strong className="text-[#003b71] font-bold">Coopertition®</strong>.
            </span>
            <span className="text-[#0066b3] font-bold text-xs uppercase tracking-wider bg-[#edf4fa] px-3.5 py-1.5 rounded-full border border-[#c9ddec]">
              Formação Integral • SENAI Taguatinga
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
