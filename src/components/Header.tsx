import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Leaf } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'categorias', label: 'Programas FIRST' },
    { id: 'temporada-biocore', label: 'Temporada 2026–2027', badge: 'BIOCORE' },
    { id: 'impacto', label: 'Impacto & STEM' },
    { id: 'equipes', label: 'Equipes FRC' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = Math.max(0, elementPosition - offset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const isVisible = isScrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out transform bg-[#edf4fa]/90 backdrop-blur-md supports-[backdrop-filter]:bg-[#edf4fa]/85 border-b border-[#c9ddec] ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto shadow-xs'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      {/* FIRST Inspires Brand Nav Bar */}
      <nav
        className="w-full transition-all duration-200"
        aria-label="Navegação principal"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between">
          {/* Brand Identity: Official FIRST Logo Motif + SENAI DF */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio');
            }}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] rounded-lg py-1 px-1.5 transition-opacity hover:opacity-90"
            id="brand-logo-link"
            aria-label="FIRST Robotics Competition SENAI Distrito Federal - Página Inicial"
          >
            {/* FIRST Geometric Iconography (Blue Triangle, Red Circle, Charcoal Square) */}
            <div className="flex items-center gap-1.5 select-none shrink-0" aria-hidden="true">
              {/* Blue Triangle */}
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[11px] border-b-[#0066b3]" />
              {/* Red Circle */}
              <div className="w-2.5 h-2.5 rounded-full bg-[#ed1c24]" />
              {/* Dark Square */}
              <div className="w-2.5 h-2.5 bg-[#17212b]" />
            </div>

            {/* Brand Titles */}
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs sm:text-sm font-black text-[#003b71] tracking-wider leading-none uppercase">
                    FIRST<sup className="text-[9px] text-[#ed1c24]">®</sup>
                  </span>
                  <span className="text-[10px] sm:text-xs font-black text-[#0066b3] tracking-wider uppercase leading-none">
                    ROBOTICS COMPETITION
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[9px] font-bold text-[#4a5c6d] tracking-wider uppercase leading-none">
                    SENAI-DF
                  </span>
                  <span className="text-[#c9ddec] text-[8px]">•</span>
                  <span className="text-[8px] bg-[#e2edf7] text-[#003b71] font-bold px-1.5 py-0.5 rounded border border-[#c9ddec]">
                    SISTEMA FIBRA
                  </span>
                </div>
              </div>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase transition-all relative rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] flex items-center gap-1.5 ${
                      isActive
                        ? 'text-[#003b71] bg-[#e2edf7] font-black border-b-2 border-[#ed1c24]'
                        : 'text-[#4a5c6d] hover:text-[#003b71] hover:bg-[#e2edf7]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className="text-[9px] font-black px-1.5 py-0.2 rounded uppercase"
                        style={{
                          backgroundColor: 'var(--biocore-green-dark)',
                          color: 'var(--biocore-lime)',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* FIRST Inspires Red CTA Button */}
            <button
              onClick={() => handleNavClick('categorias')}
              className="ml-3 primary-button inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-4 py-2 rounded-lg transition-all shadow-sm hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700] cursor-pointer"
            >
              <span>Explorar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#e2edf7] text-[#17212b] hover:bg-[#d5e6f5] border border-[#c9ddec] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b700]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#c9ddec] bg-[#edf4fa]/98 backdrop-blur-md px-4 pt-3 pb-5 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-150">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between ${
                      isActive
                        ? 'text-[#003b71] bg-[#e2edf7] font-black border-l-4 border-[#ed1c24]'
                        : 'text-[#4a5c6d] hover:text-[#003b71] hover:bg-[#e2edf7]/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{item.label}</span>
                      {item.badge && (
                        <span
                          className="text-[9px] font-black px-1.5 py-0.2 rounded uppercase"
                          style={{
                            backgroundColor: 'var(--biocore-green-dark)',
                            color: 'var(--biocore-lime)',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {isActive && (
                      <span className="text-[10px] text-[#ed1c24] font-bold">
                        SELECIONADO
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#c9ddec]">
              <button
                onClick={() => handleNavClick('categorias')}
                className="w-full primary-button flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Conhecer os Programas
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};


