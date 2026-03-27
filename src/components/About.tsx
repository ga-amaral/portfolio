"use client";

import { useEffect, useRef, useState } from "react";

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

const skills = [
  { name: "React", level: 90 },
  { name: "Next.js", level: 85 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 80 },
  { name: "Python", level: 75 },
  { name: "PostgreSQL", level: 70 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Git", level: 85 },
];

const highlights = [
  { number: "5+", label: "Anos de Experiência" },
  { number: "20+", label: "Projetos Entregues" },
  { number: "10+", label: "Tecnologias" },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-32 relative"
    >
      {/* Background Accent */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-neon-green/5 rounded-full filter blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <AnimatedSection delay={0}>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            <span className="text-neon-green">#</span> Sobre Mim
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Text Content */}
          <AnimatedSection delay={100}>
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Sou um desenvolvedor apaixonado por criar soluções inovadoras e
                experiences web memoráveis. Com foco em tecnologia moderna,
                busco sempre entregar código limpo, performático e escalável.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Minha jornada começou há 5 anos explorando diferentes
                linguagens e frameworks. Hoje, trabalho principalmente com o
                ecossistema JavaScript/TypeScript, construindo aplicações full
                stack que combinam performance com design intuitivo.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Quando não estou codando, gosto de contribuir com projetos
                open source, ler sobre novas tecnologias e compartilhar
                conhecimento com a comunidade.
              </p>
            </div>
          </AnimatedSection>

          {/* Skills & Stats */}
          <div className="space-y-12">
            {/* Stats */}
            <AnimatedSection delay={200}>
              <div className="grid grid-cols-3 gap-6">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-dark-card rounded-2xl border border-white/5"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-neon-green mb-2">
                      {item.number}
                    </div>
                    <div className="text-gray-500 text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Skills */}
            <AnimatedSection delay={300}>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-neon-green">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
