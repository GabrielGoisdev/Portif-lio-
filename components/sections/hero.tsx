"use client";

import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.13,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SpotlightCard className="p-8 lg:p-12 h-full">
      <motion.div
        variants={containerVariants}
        className="flex flex-col h-full justify-center"
      >
        {/* Profile Area & Partnership Badge */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-3">
            {/* Avatar Container with gradient border and glow effect */}
            <div className="relative p-[1.5px] rounded-full bg-gradient-to-r from-[#00E5FF] to-[#a855f7] shadow-[0_0_15px_rgba(0,229,255,0.25)] flex-shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-black/40 bg-zinc-900">
                <Image
                  src="/avatar.png"
                  alt="Gabriel Gois"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Professional/Personal Name */}
            <h3 className="text-lg lg:text-xl font-semibold text-white tracking-tight font-sans">
              Gabriel Gois
            </h3>
          </div>

          {/* Partnership Badge with Radar Pulse animation */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-sm text-white/60 self-start sm:self-auto border border-white/[0.08] hover:border-white/[0.15] transition-colors duration-300">
            <span className="relative flex h-2.5 w-2.5">
              <motion.span
                animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inline-flex h-full w-full rounded-full bg-[#00E5FF]"
              />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E5FF]" />
            </span>
            Disponível para novos projetos e parcerias
          </div>
        </motion.div>

        {/* Main Title (Maintained large typography & gradient legibility) */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl lg:text-6xl font-bold mb-5 leading-[1.1]"
        >
          <span className="text-white">Fullstack Developer</span>
          <br />
          <span className="bg-gradient-to-r from-[#00E5FF] via-[#00BCD4] to-[#a855f7] bg-clip-text text-transparent">
            & Software Enthusiast
          </span>
        </motion.h1>

        {/* Subtitle Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-white/45 mb-8 max-w-lg leading-relaxed"
        >
          Transformando ideias em experiências digitais excepcionais com código limpo e design moderno.
        </motion.p>

        {/* Action Buttons with modern micro-interactions */}
        <motion.div variants={itemVariants} className="flex gap-4">
          <MagneticButton
            onClick={() => scrollToSection("projects")}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 25px rgba(0, 229, 255, 0.45)",
              filter: "brightness(1.1)",
            }}
            className="btn-glow px-6 py-3 bg-gradient-to-r from-[#00E5FF] to-[#00BCD4] text-black rounded-xl font-semibold transition-all duration-300 flex items-center gap-2"
          >
            Ver projetos
            <ArrowRight size={18} />
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollToSection("contact")}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              borderColor: "rgba(255, 255, 255, 0.25)",
              boxShadow: "0 0 20px rgba(255, 255, 255, 0.05)",
            }}
            className="px-6 py-3 bg-white/[0.04] border border-white/[0.1] rounded-xl font-medium transition-all duration-300"
          >
            Contato
          </MagneticButton>
        </motion.div>
      </motion.div>
    </SpotlightCard>
  );
}
