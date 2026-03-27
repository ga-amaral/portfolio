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

function LiquidBlob({
  className,
  color,
  delay = 0,
}: {
  className?: string;
  color: "green" | "cyan";
  delay?: number;
}) {
  const colors = {
    green: "bg-neon-green",
    cyan: "bg-neon-cyan",
  };

  return (
    <div
      className={`absolute rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob ${className} ${colors[color]}`}
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Liquid Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <LiquidBlob className="w-96 h-96 -top-20 -left-20" color="green" delay={0} />
        <LiquidBlob className="w-80 h-80 top-1/3 right-0" color="cyan" delay={2000} />
        <LiquidBlob
          className="w-72 h-72 bottom-0 left-1/3"
          color="green"
          delay={4000}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <AnimatedSection delay={0}>
          <p className="text-neon-green text-sm font-mono mb-4 tracking-wider">
            Olá, eu sou
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            Desenvolvedor
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-cyan">
              Full Stack
            </span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            Construo experiências digitais modernas, performáticas e memoráveis.
            Apaixonado por tecnologia e design.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={300}>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-neon-green text-dark font-semibold rounded-full hover:scale-105 transition-transform duration-300 box-glow"
            >
              Ver Projetos
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-white/20 text-white rounded-full hover:border-neon-green hover:text-neon-green transition-all duration-300"
            >
              Falar Comigo
            </a>
          </div>
        </AnimatedSection>

        {/* Tech Stack Dots */}
        <AnimatedSection delay={500}>
          <div className="flex items-center gap-6 mt-16 text-gray-500 text-sm">
            <span>Tech:</span>
            <div className="flex gap-3">
              {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white/5 rounded-full hover:bg-white/10 transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
