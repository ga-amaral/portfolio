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

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="min-h-screen py-32 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-lighter to-dark opacity-50" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <AnimatedSection delay={0}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-neon-green">#</span> Vamos Conversar
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-xl mx-auto">
            Tem um projeto em mente? Gostaria de trabalhar junto? Manda uma
            mensagem!
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-dark-card/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm text-gray-400 block"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full px-6 py-4 bg-dark rounded-2xl border border-white/10 text-white placeholder-gray-500 focus:border-neon-green focus:outline-none focus:ring-1 focus:ring-neon-green/20 transition-all duration-300"
                  placeholder="Seu nome"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm text-gray-400 block"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full px-6 py-4 bg-dark rounded-2xl border border-white/10 text-white placeholder-gray-500 focus:border-neon-green focus:outline-none focus:ring-1 focus:ring-neon-green/20 transition-all duration-300"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm text-gray-400 block"
              >
                Mensagem
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full px-6 py-4 bg-dark rounded-2xl border border-white/10 text-white placeholder-gray-500 focus:border-neon-green focus:outline-none focus:ring-1 focus:ring-neon-green/20 transition-all duration-300 resize-none"
                placeholder="Conte-me sobre seu projeto..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-neon-green text-dark font-semibold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed box-glow"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Enviando...
                </span>
              ) : (
                "Enviar Mensagem"
              )}
            </button>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
