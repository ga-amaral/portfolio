"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options]);

  return [ref, isInView] as const;
}

function AnimatedSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description:
      "Plataforma completa de e-commerce com carrinho, pagamentos e painel admin.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    color: "from-neon-green to-emerald-600",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Aplicativo de gerenciamento de tarefas com drag-and-drop e colaboração em tempo real.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    color: "from-neon-cyan to-blue-600",
  },
  {
    id: 3,
    title: "Portfolio Generator",
    description:
      "Ferramenta para criar portfólios personalizados com templates diversos.",
    tags: ["Next.js", "Tailwind", "Prisma", "Vercel"],
    color: "from-purple-600 to-pink-600",
  },
  {
    id: 4,
    title: "Real-time Chat",
    description:
      "Aplicativo de chat em tempo real com rooms, arquivos e autenticação.",
    tags: ["React", "Firebase", "Material UI", "WebSocket"],
    color: "from-orange-500 to-red-600",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-32 relative">
      {/* Background Elements */}
      <div className="absolute left-0 top-1/4 w-72 h-72 bg-neon-cyan/5 rounded-full filter blur-3xl" />

      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection delay={0}>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            <span className="text-neon-green">#</span> Projetos
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={100 + index * 100}>
              <article className="group relative bg-dark-card rounded-3xl overflow-hidden border border-white/5 hover:border-neon-green/30 transition-all duration-500 hover:-translate-y-2">
                {/* Color Accent Bar */}
                <div
                  className={`h-1 bg-gradient-to-r ${project.color}`}
                />

                {/* Placeholder Visual */}
                <div className="h-48 md:h-56 relative overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                      <span className="text-4xl font-bold text-white/20">
                        {project.id}
                      </span>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-neon-green/0 group-hover:bg-neon-green/5 transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-neon-green transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs bg-white/5 text-gray-400 rounded-full border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 box-glow rounded-3xl" />
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={500}>
          <div className="mt-16 text-center">
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-neon-green hover:text-white transition-colors duration-300"
            >
              Ver todos os projetos
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
