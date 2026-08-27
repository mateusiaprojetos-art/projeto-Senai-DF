import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoriesSection } from './components/CategoriesSection';
import { SeasonBiocoreSection } from './components/SeasonBiocoreSection';
import { ImpactSection } from './components/ImpactSection';
import { TeamsSection } from './components/TeamsSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const sections = ['inicio', 'categorias', 'temporada-biocore', 'impacto', 'equipes'];
    let rafId: number | null = null;
    
    const handleScroll = () => {
      if (rafId) return;

      rafId = window.requestAnimationFrame(() => {
        // Calculate scroll progress percentage (0 - 100)
        const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollable > 0) {
          const progress = Math.min(100, Math.max(0, (window.scrollY / totalScrollable) * 100));
          setScrollProgress(progress);
        }

        // Scroll spy calculation
        const scrollPosition = window.scrollY + 200;
        for (const sectionId of sections) {
          const element = document.getElementById(sectionId);
          if (element) {
            const top = element.offsetTop;
            const height = element.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#edf4fa] text-[#17212b] selection:bg-[#0066b3] selection:text-white relative">
      {/* Barra de Progresso no Topo com paleta oficial FIRST */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-[#c9ddec]/60"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0066b3] to-[#00a3e0] transition-all duration-75 relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Detalhe vermelho FIRST na extremidade */}
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ed1c24] rounded-r-full shadow-xs" />
        </div>
      </div>

      {/* Accessible Skip Link */}
      <a
        href="#categorias"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0066b3] focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none"
      >
        Pular para o conteúdo principal
      </a>

      {/* Institutional Top & Header */}
      <Header activeSection={activeSection} />

      {/* Main One-Page Content */}
      <main id="main-content" className="flex-1">
        {/* Bloco 1 — Hero */}
        <Hero />

        {/* Bloco 2 — Jornada FIRST (Categorias: FLL, FTC, FRC) */}
        <CategoriesSection />

        {/* Bloco 3 — Temporada Oficial 2026–2027 (BIOCORE / CANOPY) */}
        <SeasonBiocoreSection />

        {/* Bloco 4 — Impacto Real (Raciocínio lógico, Liderança, Trabalho em equipe & Áreas de atuação) */}
        <ImpactSection />

        {/* Bloco 5 — Nossas Equipes FRC (Robot’s District & Federal Force) */}
        <TeamsSection />
      </main>

      {/* Bloco 6 — Encerramento e Rodapé */}
      <Footer />
    </div>
  );
}
