import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, Layers, ExternalLink, Activity } from 'lucide-react';
import { PROGRAM_CATEGORIES } from '../data/roboticsData';
import { ProgramCategory } from '../types';
import { CategoryModal } from './CategoryModal';

export const CategoriesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategory | null>(null);
  const [activeStage, setActiveStage] = useState<number>(1);
  const [hasEnteredView, setHasEnteredView] = useState<boolean>(false);
  const [showMechanicalGate, setShowMechanicalGate] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // IntersectionObserver for Section and Cards Entrance (Efeito 3 & 5)
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasEnteredView) {
          setHasEnteredView(true);
          if (!isReducedMotion) {
            setShowMechanicalGate(true);
            setTimeout(() => setShowMechanicalGate(false), 650);
          }
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    // IntersectionObserver for active card in Jornada FIRST (Efeito 4)
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-card-index') || 0);
            setActiveStage(index);
          }
        });
      },
      { threshold: 0.4 }
    );

    cardRefs.current.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      sectionObserver.disconnect();
      cardObserver.disconnect();
    };
  }, [hasEnteredView]);

  const stages = [
    { id: 0, sigla: 'FLL', label: 'Fundamentos & Lego', age: '9 a 16 anos' },
    { id: 1, sigla: 'FTC', label: 'Prototipagem & Alumínio', age: '12 a 18 anos' },
    { id: 2, sigla: 'FRC', label: 'Engenharia Industrial', age: '14 a 18 anos' },
  ];

  return (
    <section
      ref={sectionRef}
      id="categorias"
      className="scroll-mt-20 py-16 lg:py-24 bg-gradient-to-b from-[#e4eef8] via-[#edf5fc] to-[#e4eef8] text-[#17212b] relative overflow-hidden"
      aria-labelledby="categories-heading"
    >
      {/* Subtle FIRST Soft Blue Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none first-grid-pattern" aria-hidden="true">
        <div className="absolute top-6 left-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          + FIRST® PROGRESSION OF PROGRAMS
        </div>
        <div className="absolute bottom-6 right-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          [ TRACK: FLL ─► FTC ─► FRC ]
        </div>
        <div className="absolute -top-24 right-0 w-96 h-96 bg-[#0066b3]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 bg-[#ed1c24]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-[#c9ddec] text-xs sm:text-sm font-bold tracking-wider text-[#17212b] shadow-xs">
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-[#0066b3]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#ed1c24]" />
              <div className="w-1.5 h-1.5 bg-[#17212b]" />
            </div>
            <span className="font-black uppercase text-[#0066b3]">PROGRAMAS OFICIAIS FIRST®</span>
            <span className="text-[#c9ddec]">•</span>
            <span className="text-[#4a5c6d] font-bold uppercase">SENAI-DF</span>
          </div>

          <h2
            id="categories-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#003b71] tracking-tight leading-tight"
          >
            A Trilha Progressiva de{' '}
            <span className="text-[#0066b3] underline decoration-[#ed1c24] decoration-4 underline-offset-4">
              Robótica FIRST
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#4a5c6d] leading-relaxed font-normal">
            A jornada completa desenvolvida para despertar a paixão por Ciência, Tecnologia, Engenharia e Matemática (STEM), preparando os alunos desde a infância até o nível industrial.
          </p>
        </div>

        {/* Jornada FIRST (Linha Progressiva FLL → FTC → FRC) */}
        <div className="mb-12 max-w-4xl mx-auto px-2">
          <div className="bg-white/95 backdrop-blur-sm border border-[#c9ddec] rounded-2xl p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-black text-[#003b71] uppercase tracking-widest flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#ed1c24]" />
                Jornada Formativa FIRST®
              </span>
              <span className="text-[#4a5c6d] text-[11px] font-medium hidden sm:inline">
                Evolução técnica do estudante no SENAI-DF
              </span>
            </div>

            {/* Desktop Horizontal Stepper Line */}
            <div className="relative flex items-center justify-between mt-2 pt-2 pb-1">
              {/* Connecting Background Line */}
              <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[2.5px] bg-[#c9ddec] z-0" />
              {/* Active Filled Progress Line */}
              <div
                className="absolute left-8 top-1/2 -translate-y-1/2 h-[2.5px] bg-gradient-to-r from-[#0066b3] via-[#003b71] to-[#ed1c24] z-0 transition-all duration-500"
                style={{
                  width: `${(activeStage / 2) * 85}%`,
                }}
              />

              {stages.map((stg) => {
                const isCompleted = activeStage > stg.id;
                const isActive = activeStage === stg.id;

                let stageBadgeColor = 'bg-[#edf4fa] border-[#c9ddec] text-[#4a5c6d]';
                if (isActive) {
                  stageBadgeColor = stg.id === 2 ? 'bg-[#ed1c24] border-[#ed1c24] text-white ring-4 ring-[#ed1c24]/20 shadow-md scale-110' : 'bg-[#0066b3] border-[#0066b3] text-white ring-4 ring-[#0066b3]/20 shadow-md scale-110';
                } else if (isCompleted) {
                  stageBadgeColor = 'bg-[#003b71] border-[#003b71] text-white shadow-xs';
                }

                return (
                  <div key={stg.id} className="relative z-10 flex flex-col items-center group">
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-xs transition-all duration-300 border-2 ${stageBadgeColor}`}
                    >
                      {isCompleted ? (
                        <div className="flex items-center justify-center relative">
                          <span>{stg.sigla}</span>
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#ed1c24]" />
                        </div>
                      ) : (
                        stg.sigla
                      )}
                    </div>
                    <span
                      className={`text-[11px] sm:text-xs font-bold mt-1.5 text-center transition-colors ${
                        isActive ? 'text-[#003b71] font-black' : isCompleted ? 'text-[#17212b]' : 'text-[#4a5c6d]'
                      }`}
                    >
                      {stg.label}
                    </span>
                    <span className="text-[10px] text-[#4a5c6d] hidden sm:block">{stg.age}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Categories Grid matching FIRST Programs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PROGRAM_CATEGORIES.map((category, index) => {
            const isFrc = category.id === 'frc';
            const isFtc = category.id === 'ftc';

            return (
              <article
                key={category.id}
                ref={(el) => (cardRefs.current[index] = el)}
                data-card-index={index}
                id={`category-card-${category.id}`}
                className={`category-card bg-white border ${
                  isFrc
                    ? 'border-[#ed1c24] shadow-md hover:shadow-xl'
                    : 'border-[#c9ddec] hover:border-[#0066b3] shadow-xs hover:shadow-md'
                } rounded-2xl flex flex-col justify-between overflow-hidden group relative transition-all duration-300 ${
                  hasEnteredView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Image Container with Top Badges */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-100">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="w-full h-full object-cover transition-all duration-700 filter group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003b71]/90 via-[#003b71]/30 to-transparent" />

                  {/* Top Badge: Sigla & Age */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span
                      className={`px-3.5 py-1 rounded-md text-white text-xs font-black tracking-widest uppercase shadow-md ${
                        isFrc
                          ? 'bg-[#ed1c24]'
                          : isFtc
                          ? 'bg-[#f57e25]'
                          : 'bg-[#0066b3]'
                      }`}
                    >
                      {category.sigla}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#003b71] border border-white/40 text-xs font-bold shadow-xs">
                      {category.ageRange}
                    </span>
                  </div>

                  {/* Bottom Image Identity */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-blue-200 text-xs font-black uppercase tracking-wider block mb-0.5">
                      {category.name}
                    </span>
                    <h3 className="text-white text-xl sm:text-2xl font-black leading-tight drop-shadow-md">
                      {category.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Hook Quote */}
                    <blockquote className="text-xs sm:text-sm text-[#17212b] font-medium italic bg-[#edf4fa] p-4 rounded-xl border-l-4 border-[#0066b3] border border-[#c9ddec] leading-relaxed shadow-inner">
                      "{category.hook}"
                    </blockquote>

                    {/* Highlight Tags */}
                    <div className="pt-2">
                      <span className="text-[11px] font-black text-[#4a5c6d] uppercase tracking-widest block mb-2.5">
                        Competências Chave Desenvolvidas:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {category.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#e2edf7] text-[#003b71] border border-[#c9ddec] hover:bg-[#d5e6f5] transition-colors"
                          >
                            <span className={`w-2 h-2 rounded-full ${isFrc ? 'bg-[#ed1c24]' : 'bg-[#0066b3]'}`} />
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-5 border-t border-[#c9ddec]">
                    <button
                      id={`btn-entenda-${category.id}`}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-180 cursor-pointer shadow-sm hover:shadow ${
                        isFrc
                          ? 'primary-button'
                          : 'secondary-button'
                      } active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]`}
                    >
                      <span>Ver Detalhes do Programa</span>
                      <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1.5 transition-transform duration-180" />
                    </button>
                  </div>
                </div>

                {/* Linha colorida inferior no hover */}
                <div
                  className={`h-1 w-full bg-gradient-to-r from-transparent ${
                    isFrc ? 'via-[#ed1c24]' : 'via-[#0066b3]'
                  } to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </article>
            );
          })}
        </div>
      </div>

      {/* Category In-Depth Modal (Efeito 7) */}
      <CategoryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
};
