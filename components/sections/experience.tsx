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
  tags?: string[];
}

const experiences: ExperienceItem[] = [
  {
    type: "education",
    title: "Análise e Desenvolvimento de Sistemas",
    company: "UNIT — Universidade Tiradentes",
    period: "2023 – Jun. 2026",
    description: "Formação técnica e prática em desenvolvimento de software, banco de dados, redes, engenharia de requisitos e metodologias ágeis. Conclusão prevista para este mês.",
    badge: "Concluindo Agora 🎓",
  },
  {
    type: "work",
    title: "Desenvolvedor Freelancer",
    company: "Clube de Tiro CTRP",
    period: "2026",
    description: "Criação da landing page institucional do clube de tiro com foco em performance, SEO local e captura de leads. Site em produção e ativo.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    badge: "Em Produção",
  },
  {
    type: "work",
    title: "Desenvolvedor Freelancer",
    company: "M16 Armas de Fogo",
    period: "2026",
    description: "Desenvolvimento do catálogo comercial completo com painel administrativo restrito, autenticação segura, upload de imagens e integração com banco de dados PostgreSQL.",
    tags: ["Next.js 15", "Prisma", "NextAuth", "PostgreSQL"],
  },
  {
    type: "work",
    title: "Desenvolvedor de Software",
    company: "UNIT — Universidade Tiradentes",
    period: "2026",
    description: "Desenvolvimento do DocVerify AI, sistema universitário de verificação forense de documentos com Inteligência Artificial e OCR para análise de autenticidade.",
    tags: ["Python", "Next.js", "IA & OCR"],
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
              <div className={`flex-shrink-0 w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                exp.type === "education"
                  ? "bg-purple-500/10 border-purple-500/20 group-hover:bg-purple-500/20 group-hover:border-purple-500/40"
                  : "bg-orange-500/10 border-orange-500/20 group-hover:bg-orange-500/20 group-hover:border-orange-500/40"
              }`}>
                {exp.type === "work" ? (
                  <Briefcase size={18} className="text-orange-400/70" />
                ) : (
                  <GraduationCap size={18} className="text-purple-400/70" />
                )}
              </div>
              {index < experiences.length - 1 && (
                <div className="w-px flex-1 bg-white/[0.06] mt-2" />
              )}
            </div>
            
            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                <h3 className="font-semibold">{exp.title}</h3>
                <span className="text-xs text-white/35 font-mono">{exp.period}</span>
              </div>
              <div className="flex items-center flex-wrap gap-2 mb-2">
                <p className="text-white/50 text-sm">{exp.company}</p>
                {exp.badge && (
                  <span className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${
                    exp.badge === "Em Produção"
                      ? "bg-orange-500/10 text-orange-300 border-orange-500/20"
                      : "bg-purple-500/10 text-purple-300 border-purple-500/20"
                  }`}>
                    {exp.badge}
                  </span>
                )}
              </div>
              {exp.description && (
                <p className="text-white/40 text-sm leading-relaxed mb-2">{exp.description}</p>
              )}
              {exp.tags && exp.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/[0.04] border border-white/[0.08] text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}
