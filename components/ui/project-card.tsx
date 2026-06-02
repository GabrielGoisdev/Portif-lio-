"use client";

import { cn } from "@/lib/utils";
import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, HTMLMotionProps } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

interface ProjectCardProps extends HTMLMotionProps<"div"> {
  title: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl: string;
  glowColor: string;
  badge?: string;
  badgeColor?: string;
  featured?: boolean;
  role?: string;
  longDescription?: string;
  features?: string[];
  gridClass?: string;
}

export function ProjectCard({
  title,
  description,
  tags,
  demoUrl,
  githubUrl,
  imageUrl,
  glowColor,
  badge,
  badgeColor = "text-white/80",
  featured,
  className,
  role,
  longDescription,
  features,
  gridClass,
  ...props
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      rotateX.set(((y - centerY) / centerY) * -3);
      rotateY.set(((x - centerX) / centerX) * 3);
    },
    [rotateX, rotateY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
        boxShadow: isHovered
          ? `0 0 30px ${glowColor}20, 0 0 60px ${glowColor}10`
          : "none",
        borderColor: isHovered ? `${glowColor}30` : undefined,
      }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className={cn(
        "relative group overflow-hidden rounded-2xl cursor-pointer flex flex-col h-full",
        "bg-white/[0.02] backdrop-blur-md",
        "border border-white/[0.06]",
        "transition-all duration-500",
        featured && "md:col-span-2",
        className
      )}
      {...props}
    >
      {/* Image Preview Area */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={300}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        />
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            "bg-gradient-to-b from-transparent via-[#050507]/60 to-[#050507]",
            "group-hover:opacity-70"
          )}
          style={{ opacity: isHovered ? 0.7 : 0.9 }}
        />
        {badge && (
          <div className="absolute top-4 right-4 z-10">
            <span
              className={cn(
                "px-3 py-1 text-[11px] font-semibold rounded-full backdrop-blur-sm",
                "border",
                badgeColor
              )}
            >
              {badge}
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="relative p-6 pt-2 flex flex-col flex-1">
        <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-white/45 text-sm leading-relaxed mb-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 text-[11px] font-medium rounded-full bg-white/[0.04] border border-white/[0.08] text-white/60 group-hover:border-white/[0.15] group-hover:text-white/80 transition-all duration-300 whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-auto pt-4 border-t border-white/[0.06]">
          {demoUrl && (
            <a
              href={demoUrl}
              target={demoUrl.startsWith("http") ? "_blank" : undefined}
              rel={demoUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              className="btn-glow flex items-center gap-2 px-4 py-2 text-sm text-white/60 hover:text-white rounded-lg bg-white/[0.04] border border-white/[0.08] transition-all duration-300"
            >
              <ExternalLink size={14} />
              Demo
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target={githubUrl.startsWith("http") ? "_blank" : undefined}
              rel={githubUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white/50 hover:text-white rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
            >
              <Github size={14} />
              Código
            </a>
          )}
        </div>
      </div>

      {/* Glow overlay on hover */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-30"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${glowColor}15, transparent 60%)`,
          }}
        />
      )}
    </motion.div>
  );
}
