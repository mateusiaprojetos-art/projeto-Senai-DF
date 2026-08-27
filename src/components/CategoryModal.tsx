import React, { useEffect, useRef } from 'react';
import { X, Check, BookOpen, Wrench, Trophy, Users, Sparkles } from 'lucide-react';
import { ProgramCategory } from '../types';

interface CategoryModalProps {
  category: ProgramCategory | null;
  onClose: () => void;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({ category, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (category) {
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
  }, [category, onClose]);

  if (!category) return null;

  const isFrc = category.id === 'frc';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-category-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="bg-gradient-to-b from-[#00182E] via-[#002444] to-[#001E38] text-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-in fade-in zoom-in-95 duration-200 relative"
      >
        {/* Modal Header Banner */}
        <div className="sticky top-0 z-10 bg-[#00182E]/95 backdrop-blur-md border-b border-white/15 text-white px-6 py-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-black px-3 py-1 rounded-md text-white tracking-widest uppercase shadow-xs border ${
                isFrc
                  ? 'bg-[#ED1C24] border-red-300/40'
                  : category.id === 'ftc'
                  ? 'bg-[#F57E25] border-orange-300/40'
                  : 'bg-[#0066B3] border-blue-300/40'
              }`}
            >
              {category.sigla}
            </span>
            <div>
              <h3 id="modal-category-title" className="text-lg font-black text-white tracking-tight">
                {category.name}
              </h3>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold">{category.ageRange}</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 active:translate-y-0.5 transition-all duration-180 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3E0] cursor-pointer"
            aria-label="Fechar janela de detalhes"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6">
          {/* Image & Title Hook */}
          <div className="rounded-xl overflow-hidden border border-white/20 shadow-md bg-black/40">
            <img
              src={category.image}
              alt={category.imageAlt}
              className="w-full h-48 sm:h-56 object-cover opacity-90 filter contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 sm:p-5 bg-white/10 border-t border-white/15 backdrop-blur-sm">
              <span className="text-[10px] font-black text-[#00A3E0] uppercase tracking-wider block mb-0.5">
                Conceito do Programa FIRST®
              </span>
              <h4 className="text-base sm:text-lg font-black text-white">{category.title}</h4>
              <p className="text-xs sm:text-sm text-slate-200 italic font-medium mt-1">"{category.hook}"</p>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#00A3E0] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#00A3E0]" />
              Visão Geral e Metodologia
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed font-normal">
              {category.extendedDetails.overview}
            </p>
          </div>

          {/* Learning Focus & Tech */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00A3E0] mb-2">
                <Sparkles className="w-4 h-4 text-[#ED1C24]" />
                O que os alunos aprendem
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {category.extendedDetails.learningFocus}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00A3E0] mb-2">
                <Wrench className="w-4 h-4 text-[#00A3E0]" />
                Tecnologia &amp; Materiais
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {category.extendedDetails.kitAndTechnology}
              </p>
            </div>
          </div>

          {/* Competition Dynamics */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#00A3E0] flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#00A3E0]" />
              Dinâmica das Competições
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {category.extendedDetails.competitionDynamics}
            </p>
          </div>

          {/* Roles involved */}
          <div className="space-y-3 pt-2 border-t border-white/15">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#00A3E0] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#00A3E0]" />
              Papéis e Funções na Equipe
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {category.extendedDetails.rolesInvolved.map((role, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-white bg-white/10 border border-white/15 px-3.5 py-2.5 rounded-lg font-semibold backdrop-blur-sm"
                >
                  <Check className="w-4 h-4 text-[#00A3E0] shrink-0 stroke-[2.5]" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Audience Note */}
          <div className="p-4 rounded-xl bg-white/10 border-l-4 border-[#ED1C24] text-xs text-slate-200 border border-white/15 backdrop-blur-sm">
            <strong className="text-white block mb-1 font-black uppercase tracking-wider text-xs">
              Para quem é recomendado?
            </strong>
            {category.extendedDetails.whoIsItFor}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#00182E]/95 border-t border-white/15 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-300 font-semibold text-center sm:text-left">
            SENAI Taguatinga &amp; Sistema Fibra • FIRST®
          </span>
          <button
            onClick={onClose}
            className={`w-full sm:w-auto px-6 py-2.5 text-xs font-bold uppercase tracking-wider ${
              isFrc ? 'bg-[#ED1C24] hover:bg-[#C81018]' : 'bg-[#0066B3] hover:bg-[#004F8C]'
            } text-white rounded-xl transition-colors cursor-pointer border border-white/20 shadow-md`}
          >
            Fechar Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};
