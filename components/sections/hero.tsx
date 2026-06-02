"use client";

import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <SpotlightCard className="p-8 lg:p-12 h-full">
      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card mb-6 text-sm text-white/60">
        <span className="relative flex h-2.5 w-2.5">
          <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#00E5FF]" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E5FF]" />
        </span>
        Disponível para novos projetos e parcerias
      </div>
      
      <h1 className="text-4xl lg:text-6xl font-bold mb-5 leading-[1.1]">
        <span className="text-white">Fullstack Developer</span>
        <br />
        <span className="bg-gradient-to-r from-[#00E5FF] via-[#00BCD4] to-[#a855f7] bg-clip-text text-transparent">
          & Software Enthusiast
        </span>
      </h1>
      
      <p className="text-lg text-white/45 mb-8 max-w-lg leading-relaxed">
        Transformando ideias em experiências digitais excepcionais com código limpo e design moderno.
      </p>
      
      <div className="flex gap-4">
        <MagneticButton className="btn-glow px-6 py-3 bg-gradient-to-r from-[#00E5FF] to-[#00BCD4] text-black rounded-xl font-semibold hover:opacity-90 transition-all duration-300 flex items-center gap-2">
          Ver projetos
          <ArrowRight size={18} />
        </MagneticButton>
        
        <MagneticButton className="btn-glow px-6 py-3 bg-white/[0.04] border border-white/[0.1] rounded-xl font-medium transition-all duration-300 hover:bg-white/[0.08]">
          Contato
        </MagneticButton>
      </div>
    </SpotlightCard>
  );
}
