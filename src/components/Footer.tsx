import React from 'react';
import { ExternalLink, Instagram, ShieldCheck, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#002b52] text-white pt-16 pb-10 relative overflow-hidden border-t border-[#003b71]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Closing Statement Box - FIRST & SENAI Institutional Card */}
        <div className="rounded-2xl bg-white/10 border border-white/15 p-8 sm:p-10 text-center max-w-4xl mx-auto space-y-5 backdrop-blur-sm shadow-md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#00A3E0] text-xs font-black tracking-widest uppercase">
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[6px] border-b-[#0066b3]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#ed1c24]" />
              <div className="w-1.5 h-1.5 bg-white" />
            </div>
            <span>MISSÃO E VISÃO DE FUTURO</span>
          </div>

          <p className="text-xl sm:text-2xl text-white font-bold leading-relaxed">
            “Do primeiro contato com a engenharia às grandes arenas mundiais, a robótica do SENAI-DF capacita os jovens para liderar a transformação tecnológica e industrial do Brasil.”
          </p>

          <div className="pt-2">
            <a
              id="first-inspires-official-link"
              href="https://www.firstinspires.org/programs/frc/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ed1c24] hover:bg-[#c9141c] text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:translate-y-0.5"
            >
              <span>Portal Oficial FIRST® Robotics Competition</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Institutional & Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8 border-t border-white/15 text-sm">
          {/* Col 1: Institutional */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#0066b3] text-white font-black tracking-tight px-2.5 py-1 rounded-[4px] text-sm leading-none shadow-xs select-none">
                SENAI
              </div>
              <div className="h-6 w-[1.5px] bg-white/20" />
              <div>
                <span className="font-black text-sm text-white tracking-tight block uppercase">DISTRITO FEDERAL</span>
                <span className="text-[10px] font-bold text-[#00A3E0] uppercase tracking-wider">Sistema Fibra</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Centro de excelência em robótica educacional e de alta competição sediado no SESI SENAI Taguatinga, Distrito Federal.
            </p>
          </div>

          {/* Col 2: Institutional Entities */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-widest text-xs text-[#00A3E0] border-b border-white/15 pb-1.5">
              Instituições Vinculadas
            </h4>
            <div className="space-y-1.5 text-slate-300">
              <p className="font-bold text-white">SENAI Distrito Federal</p>
              <p className="font-bold text-white">SESI SENAI Taguatinga</p>
              <p className="font-bold text-white">Sistema Fibra (Federação das Indústrias)</p>
              <p className="text-[11px] text-slate-400 pt-1">Taguatinga • Brasília - DF</p>
            </div>
          </div>

          {/* Col 3: The 2 Teams */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-widest text-xs text-[#00A3E0] border-b border-white/15 pb-1.5">
              Nossas Equipes FRC
            </h4>
            <div className="space-y-3">
              <div>
                <a
                  href="https://www.instagram.com/robotsdistrict/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#00A3E0] flex items-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#00A3E0]" />
                  <span>Robot’s District — FRC #9484</span>
                </a>
                <span className="text-[11px] text-slate-400 block mt-0.5">Estreia 2024 • 1ª Equipe FRC do DF</span>
              </div>

              <div>
                <a
                  href="https://www.instagram.com/frc10466/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#00A3E0] flex items-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#ed1c24]" />
                  <span>Federal Force — FRC #10466</span>
                </a>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Estreia 2025 • Rookie All-Star Mundial
                </span>
              </div>
            </div>
          </div>

          {/* Col 4: Programs & Back to Top */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-black uppercase tracking-widest text-xs text-[#00A3E0] border-b border-white/15 pb-1.5">
              Programas Oficiais
            </h4>
            <ul className="space-y-1 text-slate-300 text-xs">
              <li>• FIRST® LEGO® League (FLL)</li>
              <li>• FIRST® Tech Challenge (FTC)</li>
              <li>• FIRST® Robotics Competition (FRC)</li>
            </ul>
            <div className="pt-3">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-lg border border-white/20 transition-all cursor-pointer shadow-xs"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#00A3E0]" />
                Voltar ao topo
              </button>
            </div>
          </div>
        </div>

        {/* Institutional Disclaimer & Copyright */}
        <div className="pt-8 border-t border-white/15 space-y-4 text-xs text-slate-300 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="max-w-2xl text-[11px] leading-relaxed">
              <strong className="text-white">Aviso Institucional:</strong> Este portal é um site institucional do projeto de robótica educacional vinculado ao SENAI-DF e ao Sistema Fibra em Taguatinga (DF). FIRST®, LEGO®, FLL®, FTC® e FRC® são marcas registradas de suas respectivas organizações.
            </p>
            <div className="shrink-0 flex items-center gap-2 text-[11px] text-white bg-white/10 px-3.5 py-1.5 rounded-md border border-white/20 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#00A3E0]" />
              <span>SENAI-DF • Sistema Fibra</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px]">
            <p>
              © {new Date().getFullYear()} Robótica Educacional SENAI-DF &amp; Sistema Fibra.
            </p>
            <p className="text-white font-bold bg-white/10 px-3 py-1 rounded border border-white/15">
              Desenvolvido por John Reinner &amp; Mateus Araujo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
