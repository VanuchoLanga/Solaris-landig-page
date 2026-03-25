import { Button } from "./ui/button";
import { Menu, Phone, Mail, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-emerald-600 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(11) 3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@solis.com.br</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Seg - Sex: 8h às 18h | Sáb: 9h às 13h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg md:top-0"
            : "bg-white/95 backdrop-blur-sm md:top-[40px]"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900">Solis Energia</span>
                <p className="text-xs text-gray-500">Energia Solar Sustentável</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Início
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Sobre Nós
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Serviços
              </a>
              <a
                href="#solutions"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Soluções
              </a>
              <a
                href="#projects"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Projetos
              </a>
              <a
                href="#blog"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Blog
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
              >
                Contato
              </a>
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant="outline"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              >
                Simular Economia
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg">
                Solicitar Orçamento
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-6 border-t border-gray-200">
              <div className="flex flex-col gap-4">
                <a
                  href="#home"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Início
                </a>
                <a
                  href="#about"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sobre Nós
                </a>
                <a
                  href="#services"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Serviços
                </a>
                <a
                  href="#solutions"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Soluções
                </a>
                <a
                  href="#projects"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Projetos
                </a>
                <a
                  href="#blog"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </a>
                <a
                  href="#contact"
                  className="text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contato
                </a>
                <div className="flex flex-col gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 w-full"
                  >
                    Simular Economia
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full">
                    Solicitar Orçamento
                  </Button>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
