"use client";

import { ProjectCard } from "@/components/ui/project-card";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { X, ExternalLink, Github, Sparkles } from "lucide-react";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    title: "Clube de Tiro CTRP",
    description: "Landing page de alta conversão desenvolvida para um clube de tiro, focada em performance, SEO e captura de leads. Design robusto e responsivo.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://clubedetiroctrp.com.br",
    imageUrl: "/ctrp-preview.png",
    glowColor: "#f97316",
    badge: "Em Produção",
    badgeColor: "bg-orange-500/10 text-orange-300 border-orange-500/30",
    role: "Desenvolvedor Fullstack & UX Designer",
    longDescription: "Landing page projetada para maximizar as conversões de novos membros para o clube de tiro. Focado em SEO local e performance otimizada, alcançando 100/100 nas métricas do Google Lighthouse. Conta com um formulário de contato integrado e animações fluidas que guiam o usuário.",
    features: [
      "Design moderno com Dark Mode",
      "Performance e SEO topo de linha (100/100 Lighthouse)",
      "Formulários integrados para captura de leads",
      "Animações dinâmicas no scroll"
    ],
    gridClass: "md:col-span-2 lg:col-span-2",
    featured: true,
  },
  {
    title: "DocVerify AI",
    description: "Aplicação desktop para verificação forense de documentos usando IA e OCR.",
    tags: ["Python", "SQLite", "AI Models"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "/docverify_preview.png",
    glowColor: "#10b981",
    badge: "IA & Security",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    role: "Engenheiro de IA & Software",
    longDescription: "Sistema voltado para análise e verificação forense de documentos de identidade e certificados. Utiliza algoritmos avançados de Visão Computacional e OCR para reconhecer fraudes textuais, assinaturas inconsistentes e adulterações digitais.",
    features: [
      "Detecção automatizada de adulterações",
      "Extração de dados via OCR de alta precisão",
      "Processamento local seguro de documentos privados",
      "Geração de relatórios forenses em PDF"
    ],
    gridClass: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "Falcon's Bot",
    description: "Plataforma de análise de dados esportivos em tempo real e sinais de apostas via Telegram.",
    tags: ["TypeScript", "Node.js", "APIs"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    glowColor: "#a855f7",
    badge: "Real-Time Data",
    badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    role: "Desenvolvedor Backend & Engenheiro de Integrações",
    longDescription: "Plataforma de alta performance para processamento em tempo real de estatísticas de futebol. Os algoritmos analisam dados de partidas ao vivo e disparam alertas automatizados e previsões probabilísticas diretamente em canais do Telegram e em um painel web.",
    features: [
      "WebSockets de baixíssima latência",
      "Integração robusta com a API do Telegram",
      "Filtros e estratégias customizadas por usuários",
      "Dashboard administrativo para controle de assinaturas"
    ],
    gridClass: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "M16 Armas de Fogo",
    description: "Catálogo comercial com administração interna, autenticação segura, processamento de imagens e backend em Next.js integrado ao PostgreSQL.",
    tags: ["Next.js 15", "React 19", "Tailwind CSS 4", "Prisma", "PostgreSQL", "NextAuth"],
    demoUrl: "https://m16armasdefogo.vercel.app/",
    githubUrl: "#",
    imageUrl: "/m16-preview.png",
    glowColor: "#ef4444",
    badge: "Full-Stack",
    badgeColor: "bg-red-500/10 text-red-300 border-red-500/30",
    role: "Desenvolvedor Fullstack",
    longDescription: "M16 Armas de Fogo é um website de catálogo comercial de alta performance com painel administrativo restrito. Desenvolvido com as tecnologias mais modernas do ecossistema React/Next.js, o projeto conta com rotas de API seguras para CRUD de produtos, upload de imagens com processamento e otimização automatizada para WebP usando Sharp, e autenticação robusta via NextAuth com senhas criptografadas por bcryptjs.",
    features: [
      "Página inicial premium em Dark Mode com Hero e CTA",
      "Catálogo completo com busca, categorias e detalhes de produtos",
      "Painel admin seguro para gerenciamento completo do catálogo",
      "Upload e processamento de imagens convertidas para WebP via Sharp",
      "Banco de dados relacional PostgreSQL integrado com Prisma ORM",
      "Autenticação segura de administradores com NextAuth e bcryptjs"
    ],
    gridClass: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "NOCTUM",
    description: "Plataforma SaaS completa de gerenciamento de motéis: app desktop Tauri, API cloud em Rust/Axum e painéis web em Next.js 14. Arquitetura multi-tenant com JWT RS256.",
    tags: ["Rust", "Axum", "Tauri 2", "React 19", "Next.js 14", "TypeScript", "PostgreSQL", "SQLite", "Docker", "JWT RS256"],
    demoUrl: "#",
    githubUrl: "#",
    imageUrl: "/noctum-preview.png",
    glowColor: "#6C63FF",
    badge: "Em Produção",
    badgeColor: "bg-violet-500/10 text-violet-300 border-violet-500/30",
    role: "Arquiteto de Software & Desenvolvedor Fullstack",
    longDescription: "NOCTUM é uma plataforma SaaS de nível enterprise para gerenciamento completo de motéis, composta por 4 produtos integrados: um app desktop cross-platform (Tauri 2 + React 19) para operadores, uma API cloud de ultra-baixa latência em Rust + Axum com isolamento multi-tenant via PostgreSQL schemas, um painel administrativo central (Next.js 14) e um portal exclusivo para proprietários com dashboards financeiros em tempo real (Recharts + Shadcn/ui). A arquitetura garante operação offline via SQLite local com sincronização bidirecional ao reconectar.",
    features: [
      "App Desktop (Tauri 2 + React 19): mapa de suites interativo, caixa e turno de trabalho",
      "API Cloud em Rust/Axum: latência ultra-baixa, JWT RS256, multi-tenant com schema isolation",
      "Planos Basic, Pro e Enterprise com feature flags controladas por licença",
      "Master Panel (Next.js 14): gestão centralizada de usuários, papéis e permissões",
      "Owner Portal (Next.js 14 + Shadcn/ui): métricas financeiras e gráficos com Recharts",
      "Sincronização bidirecional SQLite ↔ PostgreSQL com suporte a modo offline",
      "SQLx com compile-time query validation — zero surpresas em runtime",
      "Containerização Docker com hot-reload e migrações automáticas"
    ],
    gridClass: "md:col-span-2 lg:col-span-3",
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  // Esc key listener and background scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div id="projects" className="col-span-full flex flex-col">
      {/* Inner container propagates variant from parent StaggerItem */}
      <motion.div
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.1, delayChildren: 0.05 },
          },
        }}
        className="flex flex-col"
      >
        {/* Title – first child to appear */}
        <motion.h2
          className="text-3xl font-bold mb-8"
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.65, ease: EASE },
            },
          }}
        >
          <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent font-sans">
            Projetos em Destaque
          </span>
        </motion.h2>

        {/* Cards grid – each card cascades in after the title */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.11 },
            },
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className={project.gridClass}
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: EASE },
                },
              }}
            >
              <ProjectCard
                onClick={() => setSelectedProject(project)}
                className="w-full h-full"
                {...project}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Detailed Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.25 }}
              className="relative w-full max-w-2xl bg-[#0a0a0c] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header Image Banner */}
              <div className="relative h-48 sm:h-64 w-full flex-shrink-0">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 672px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 border border-white/10 text-white/70 hover:text-white hover:bg-black/60 transition-all z-20"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight font-sans">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.badge && (
                      <span className={cn("px-2.5 py-0.5 text-xs font-semibold rounded-full border", selectedProject.badgeColor)}>
                        {selectedProject.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#00E5FF] font-medium uppercase tracking-wider">
                    {selectedProject.role}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 font-sans">
                    Sobre o Projeto
                  </h4>
                  <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 font-sans">
                    Principais Recursos
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/60">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Sparkles size={14} className="text-[#00E5FF] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 font-sans">
                    Tecnologias
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] border border-white/[0.08] text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Footer Actions */}
              <div className="p-6 border-t border-white/[0.08] bg-black/20 flex gap-4 flex-shrink-0">
                {selectedProject.demoUrl && selectedProject.demoUrl !== "#" && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center gap-2 px-4 py-3 text-sm text-black font-semibold rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00BCD4] hover:brightness-110 transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)]"
                  >
                    <ExternalLink size={16} />
                    Acessar Demo
                  </a>
                )}
                {selectedProject.githubUrl && selectedProject.githubUrl !== "#" && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center gap-2 px-4 py-3 text-sm text-white/70 hover:text-white rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-all"
                  >
                    <Github size={16} />
                    Ver Código
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
