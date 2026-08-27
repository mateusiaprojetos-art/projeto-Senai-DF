import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, Award, Calendar, MapPin, Building2, Check, Instagram, Sparkles } from 'lucide-react';
import { RoboticsTeam } from '../types';

interface TeamModalProps {
  team: RoboticsTeam | null;
  onClose: () => void;
}

export const TeamModal: React.FC<TeamModalProps> = ({ team, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (team) {
      lastActiveElementRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
          return;
        }

        // Focus trap
        if (e.key === 'Tab' && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusableElements.length > 0) {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => closeButtonRef.current?.focus(), 50);

      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
        if (lastActiveElementRef.current) {
          lastActiveElementRef.current.focus();
        }
      };
    }
  }, [team, onClose]);

  if (!team) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#17212b]/60 backdrop-blur-sm transition-all duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-team-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="bg-white text-[#17212b] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#c9ddec] animate-in fade-in zoom-in-95 duration-200 relative"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#c9ddec] px-6 py-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-black px-3 py-1 rounded-md text-white uppercase tracking-widest ${
                team.id === 'federal-force'
                  ? 'bg-[#ed1c24]'
                  : 'bg-[#0066b3]'
              }`}
            >
              {team.fullTag}
            </span>
            <div>
              <h3 id="modal-team-title" className="text-lg sm:text-xl font-black text-[#003b71] tracking-tight">
                {team.name}
              </h3>
              <p className="text-xs text-[#53616d] uppercase tracking-wider font-semibold">{team.affiliation}</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#53616d] hover:text-[#17212b] hover:bg-[#edf4fa] active:translate-y-0.5 transition-all duration-180 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] cursor-pointer"
            aria-label="Fechar detalhes da equipe"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-7 space-y-6">
          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {team.photos.map((photo, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-[#c9ddec] bg-[#edf4fa] shadow-xs">
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-44 object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <p className="p-3 text-[11px] text-[#53616d] font-medium leading-snug bg-[#edf4fa] border-t border-[#c9ddec]">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Institutional Info */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-[#edf4fa] rounded-xl border border-[#c9ddec] text-xs">
            <div>
              <span className="text-[10px] text-[#53616d] block mb-0.5 font-bold uppercase tracking-wider">Localização</span>
              <strong className="text-[#003b71] flex items-center gap-1 font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#0066b3]" />
                Taguatinga - DF
              </strong>
            </div>
            <div>
              <span className="text-[10px] text-[#53616d] block mb-0.5 font-bold uppercase tracking-wider">Estreia na FRC</span>
              <strong className="text-[#003b71] flex items-center gap-1 font-bold">
                <Calendar className="w-3.5 h-3.5 text-[#ed1c24]" />
                Temporada {team.debutYear}
              </strong>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[10px] text-[#53616d] block mb-0.5 font-bold uppercase tracking-wider">Vinculação</span>
              <strong className="text-[#003b71] flex items-center gap-1 font-bold">
                <Building2 className="w-3.5 h-3.5 text-[#0066b3]" />
                SESI SENAI Taguatinga
              </strong>
            </div>
          </div>

          {/* Institutional Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0066b3]">
              Trajetória e Propósito
            </h4>
            <p className="text-sm text-[#53616d] leading-relaxed font-normal">
              {team.description}
            </p>
          </div>

          {/* Official Awards & Verified Achievements */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0066b3] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#ed1c24]" />
              Conquistas e Registros Oficiais Confirmados
            </h4>
            <div className="space-y-2">
              {team.verifiedAwards.map((award, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#edf4fa] border border-[#c9ddec] text-xs text-[#003b71] shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-[#ed1c24] shrink-0" />
                  <span className="font-bold">{award}</span>
                </div>
              ))}
            </div>
          </div>

          {/* History Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0066b3]">
              Marcos da Equipe
            </h4>
            <ul className="space-y-2 text-xs text-[#53616d]">
              {team.historyHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0066b3] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-2 pt-2 border-t border-[#c9ddec]">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#53616d]">
              Áreas de Especialização Técnica
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {team.specialties.map((spec, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#edf4fa] text-[#003b71] px-3 py-1 rounded-md border border-[#c9ddec] font-semibold"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#edf4fa] border-t border-[#c9ddec] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={team.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-black uppercase tracking-widest ${
              team.id === 'federal-force'
                ? 'bg-[#ed1c24] hover:bg-[#c9141c]'
                : 'bg-[#0066b3] hover:bg-[#005493]'
            } text-white rounded-xl transition-all shadow-xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]`}
          >
            <Instagram className="w-4 h-4 text-white" />
            <span>Acompanhar no Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
          </a>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#53616d] hover:text-[#17212b] bg-white hover:bg-[#e2edf7] rounded-xl border border-[#c9ddec] transition-colors cursor-pointer shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
