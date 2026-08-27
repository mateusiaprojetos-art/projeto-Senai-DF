import React, { useState } from 'react';
import {
  Instagram,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { TEAMS_DATA } from '../data/roboticsData';
import { RoboticsTeam } from '../types';
import { TeamModal } from './TeamModal';

export const TeamsSection: React.FC = () => {
  const [selectedTeam, setSelectedTeam] = useState<RoboticsTeam | null>(null);

  return (
    <section
      id="equipes"
      className="scroll-mt-20 py-16 lg:py-24 bg-gradient-to-b from-[#e4eef8] via-[#ebf4fb] to-[#deebf6] text-[#17212b] relative overflow-hidden"
      aria-labelledby="teams-heading"
    >
      {/* FIRST Inspires Blueprint Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none first-grid-pattern" aria-hidden="true">
        <div className="absolute top-6 left-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          + SENAI_TAGUATINGA_DF [FRC_ROBOTS_LAB]
        </div>
        <div className="absolute bottom-6 right-6 text-[#17212b] font-mono text-[10px] font-bold tracking-widest hidden sm:block">
          [ TEAMS: #9484 ROBOT'S DISTRICT • #10466 FEDERAL FORCE ]
        </div>
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#0066b3]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#ed1c24]/5 rounded-full blur-3xl" />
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
            <span className="font-black uppercase text-[#0066b3]">EQUIPES OFICIAIS FRC DO DF</span>
            <span className="text-[#c9ddec]">•</span>
            <span className="text-[#4a5c6d] font-bold uppercase">SENAI TAGUATINGA</span>
          </div>

          <h2
            id="teams-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#003b71] tracking-tight leading-tight"
          >
            Equipes de Robótica FRC do{' '}
            <span className="text-[#0066b3] underline decoration-[#ed1c24] decoration-4 underline-offset-4">
              SENAI-DF
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#4a5c6d] leading-relaxed font-normal">
            Em Taguatinga, estudantes projetam, usinam e programam robôs industriais de alta performance na categoria FRC (FIRST Robotics Competition), representando o Distrito Federal no Brasil e no Mundial de Houston.
          </p>
        </div>

        {/* 2 Equal Prominence Team Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {TEAMS_DATA.map((team) => {
            const isFederalForce = team.id === 'federal-force';
            return (
              <article
                key={team.id}
                id={`team-card-${team.id}`}
                className={`team-card bg-white border ${
                  isFederalForce ? 'border-[#ed1c24]/40' : 'border-[#0066b3]/40'
                } hover:border-[#0066b3] focus-within:border-[#0066b3] rounded-2xl flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative`}
              >
                {/* Card Header & Photo */}
                <div>
                  <div className="relative h-72 sm:h-80 overflow-hidden bg-[#17212b]">
                    <img
                      src={team.photos[0].url}
                      alt={team.photos[0].alt}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00182E] via-[#00182E]/40 to-transparent" />

                    {/* Top Badges with Highlighted Team Number */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span
                        className={`px-3.5 py-1 rounded-md text-white text-xs font-black uppercase tracking-widest shadow-md ${
                          isFederalForce ? 'bg-[#ed1c24]' : 'bg-[#0066b3]'
                        }`}
                      >
                        {team.fullTag}
                      </span>
                      <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold shadow-xs border border-white/20">
                        Estreia {team.debutYear}
                      </span>
                    </div>

                    {/* Team Identity in Photo overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-xs font-black text-[#00A3E0] uppercase tracking-wider block mb-0.5">
                        {team.badge}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-md">
                        {team.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 uppercase tracking-wider mt-0.5 font-semibold">
                        {team.affiliation} • {team.location}
                      </p>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-8 space-y-5">
                    {/* Tagline */}
                    <p className="text-xs sm:text-sm font-medium text-[#17212b] leading-relaxed italic border-l-4 border-[#0066b3] pl-4 py-3 bg-[#edf4fa] rounded-r-xl border border-[#c9ddec]">
                      "{team.tagline}"
                    </p>

                    {/* Verified Awards & Highlights */}
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-black text-[#4a5c6d] uppercase tracking-widest block">
                        Registros Oficiais e Conquistas FIRST:
                      </span>
                      <div className="space-y-2">
                        {team.verifiedAwards.map((award, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#003b71] bg-[#edf4fa] border border-[#c9ddec] p-3.5 rounded-xl shadow-xs"
                          >
                            <Sparkles className="w-4 h-4 text-[#ed1c24] shrink-0" />
                            <span>{award}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[11px] font-black text-[#4a5c6d] uppercase tracking-widest block">
                        Destaques da Trajetória:
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#4a5c6d]">
                        {team.historyHighlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#0066b3] shrink-0 mt-1.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 sm:p-8 pt-0 border-t border-[#c9ddec] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4">
                  <a
                    id={`instagram-link-${team.id}`}
                    href={team.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl ${
                      isFederalForce
                        ? 'bg-[#ed1c24] hover:bg-[#c9141c]'
                        : 'bg-[#0066b3] hover:bg-[#005493]'
                    } active:translate-y-0.5 text-white text-xs font-black uppercase tracking-widest transition-all shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]`}
                  >
                    <Instagram className="w-4 h-4 text-white group-hover/btn:scale-110 transition-transform" />
                    <span>Instagram Oficial</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>

                  <button
                    id={`details-btn-${team.id}`}
                    type="button"
                    onClick={() => setSelectedTeam(team)}
                    className="group/btn inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-xl bg-[#edf4fa] hover:bg-[#e2edf7] active:translate-y-0.5 text-[#003b71] border border-[#c9ddec] hover:border-[#0066b3] text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]"
                  >
                    <span>Histórico Completo</span>
                    <ChevronRight className="w-4 h-4 text-[#0066b3] group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Linha fina percorrendo a borda inferior no hover */}
                <div
                  className={`h-1 w-full bg-gradient-to-r from-transparent ${
                    isFederalForce ? 'via-[#ed1c24]' : 'via-[#0066b3]'
                  } to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300`}
                />
              </article>
            );
          })}
        </div>
      </div>

      {/* Team Detail Modal */}
      <TeamModal
        team={selectedTeam}
        onClose={() => setSelectedTeam(null)}
      />
    </section>
  );
};
