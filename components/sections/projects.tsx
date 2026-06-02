"use client";

import { ProjectCard } from "@/components/ui/project-card";

const projects = [
  {
    title: "Clube de Tiro CTRP",
    description: "Landing page de alta conversão desenvolvida para um clube de tiro, focada em performance, SEO e captura de leads. Design robusto e responsivo.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://clubedetiroctrp.com.br",
    imageUrl: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=800&q=80",
    glowColor: "#f97316",
    badge: "Em Produção",
    badgeColor: "bg-orange-500/10 text-orange-300 border-orange-500/30",
    featured: true,
  },
  {
    title: "DocVerify AI",
    description: "Aplicação desktop para verificação forense de documentos usando IA e OCR para análise de certificados acadêmicos e médicos.",
    tags: ["Python", "Next.js", "AI Models"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    glowColor: "#10b981",
    badge: "IA & Security",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  },
  {
    title: "Falcon's Bot",
    description: "Plataforma de análise de dados esportivos em tempo real e sinais de apostas via Telegram e Web.",
    tags: ["TypeScript", "Node.js", "APIs de Dados em Tempo Real"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    glowColor: "#a855f7",
    badge: "Real-Time Data",
    badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
  },
  {
    title: "Catálogo Digital Premium",
    description: "Sistema de catálogo e inventário digital personalizado para empresas, com foco em UX refinada.",
    tags: ["React", "Tailwind CSS", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    glowColor: "#06b6d4",
  },
];

export function Projects() {
  return (
    <div className="col-span-full">
      <h2 className="text-3xl font-bold mb-8">
        <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
          Projetos em Destaque
        </span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}
