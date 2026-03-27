export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm">
          © {currentYear} — Feito com{" "}
          <span className="text-neon-green">♥</span> e tecnologia
        </p>
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="#"
            className="text-gray-500 hover:text-neon-cyan transition-colors duration-300 text-sm"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-neon-cyan transition-colors duration-300 text-sm"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-neon-cyan transition-colors duration-300 text-sm"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
