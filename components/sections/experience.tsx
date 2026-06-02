"use client";

import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Briefcase, GraduationCap } from "lucide-react";

interface ExperienceItem {
  type: "work" | "education";
  title: string;
  company: string;
  period: string;
  description?: string;
  badge?: string;
}

const experiences: ExperienceItem[] = [
  {
    type: "work",
    title: "Senior Full Stack Developer",
    company: "Tech Company",
    period: "2022 - Presente",
    description: "Desenvolvimento de aplicações web escaláveis e liderança técnica de projetos.",
  },
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Startup Inc.",
    period: "2020 - 2022",
    description: "Criação de MVPs e produtos digitais do zero.",
  },
  {
    type: "education",
    title: "Análise e Desenvolvimento de Sistemas",
    company: "Unit - Universidade Tiradentes",
    period: "2023 - Presente",
    badge: "Último Período",
  },
];

export function Experience() {
  return (
    <SpotlightCard className="h-full">
      <h2 className="text-2xl font-bold mb-6">Experiência & Formação</h2>
      
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index} className="flex gap-4 group">
            <div className="flex flex-col items-center">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-white/[0.15] transition-all duration-300">
                {exp.type === "work" ? (
                  <Briefcase size={18} className="text-white/50" />
                ) : (
                  <GraduationCap size={18} className="text-white/50" />
                )}
              </div>
              {index < experiences.length - 1 && (
                <div className="w-px flex-1 bg-white/[0.06] mt-2" />
              )}
            </div>
            
            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                <h3 className="font-semibold">{exp.title}</h3>
                <span className="text-sm text-white/40">{exp.period}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <p className="text-white/50 text-sm">{exp.company}</p>
                {exp.badge && (
                  <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {exp.badge}
                  </span>
                )}
              </div>
              {exp.description && (
                <p className="text-white/40 text-sm leading-relaxed">{exp.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}
