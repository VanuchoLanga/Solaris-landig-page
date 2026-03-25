import { useState } from "react";
import { MapPin, Calendar, Zap } from "lucide-react";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("todos");

  const categories = [
    { id: "todos", label: "Todos os Projetos" },
    { id: "residencial", label: "Residencial" },
    { id: "comercial", label: "Comercial" },
    { id: "industrial", label: "Industrial" },
  ];

  const projects = [
    {
      id: 1,
      title: "Residência Familiar - São Paulo",
      category: "residencial",
      location: "São Paulo, SP",
      date: "Março 2026",
      power: "12 kWp",
      image: "https://images.unsplash.com/photo-1767429168282-dc38970e8d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHNvbGFyJTIwcGFuZWxzJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NDM2MzE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Sistema completo com 30 painéis solares e inversor inteligente",
      savings: "92%",
    },
    {
      id: 2,
      title: "Edifício Comercial - Rio de Janeiro",
      category: "comercial",
      location: "Rio de Janeiro, RJ",
      date: "Fevereiro 2026",
      power: "85 kWp",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3NDI3NjY5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Instalação de grande porte com sistema de monitoramento avançado",
      savings: "88%",
    },
    {
      id: 3,
      title: "Parque Solar Industrial - Minas Gerais",
      category: "industrial",
      location: "Belo Horizonte, MG",
      date: "Janeiro 2026",
      power: "320 kWp",
      image: "https://images.unsplash.com/flagged/photo-1574359980899-5cf19389d281?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGZhcm0lMjBpbnN0YWxsYXRpb24lMjB3b3JrZXJzfGVufDF8fHx8MTc3NDM2MjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Maior projeto do ano com mais de 800 painéis solares",
      savings: "95%",
    },
    {
      id: 4,
      title: "Condomínio Residencial - Curitiba",
      category: "residencial",
      location: "Curitiba, PR",
      date: "Dezembro 2025",
      power: "45 kWp",
      image: "https://images.unsplash.com/photo-1700529289398-dd313f11c9cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW5zdGFsbGF0aW9uJTIwcm9vZiUyMHdvcmtlcnN8ZW58MXx8fHwxNzc0MzYzMTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Sistema compartilhado para 24 unidades residenciais",
      savings: "90%",
    },
    {
      id: 5,
      title: "Loja de Varejo - Porto Alegre",
      category: "comercial",
      location: "Porto Alegre, RS",
      date: "Novembro 2025",
      power: "28 kWp",
      image: "https://images.unsplash.com/photo-1694327671725-e2a81cda3436?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlciUyMGJsdWVwcmludCUyMHBsYW5uaW5nJTIwc29sYXJ8ZW58MXx8fHwxNzc0MzYzMTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Solução sustentável para redução de custos operacionais",
      savings: "87%",
    },
    {
      id: 6,
      title: "Fazenda Solar - Goiás",
      category: "industrial",
      location: "Goiânia, GO",
      date: "Outubro 2025",
      power: "150 kWp",
      image: "https://images.unsplash.com/photo-1604062604180-60878425cd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHRlY2hub2xvZ3klMjBjbG9zZXVwfGVufDF8fHx8MTc3NDM2MjU3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Energia limpa para operações agrícolas sustentáveis",
      savings: "93%",
    },
  ];

  const filteredProjects =
    activeCategory === "todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Portfólio
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Projetos Que Nos
            <span className="block text-emerald-600">Orgulham</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Conheça alguns dos nossos projetos mais recentes e veja como estamos transformando o
            futuro energético de residências, empresas e indústrias.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-emerald-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-3xl overflow-hidden border-2 border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Savings Badge */}
                <div className="absolute top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-full font-bold shadow-xl">
                  {project.savings} economia
                </div>

                {/* Power Badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-gray-900">{project.power}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Meta Information */}
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>{project.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-emerald-600 mb-2">1,200+</div>
            <div className="text-gray-600">Projetos Concluídos</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-emerald-600 mb-2">315</div>
            <div className="text-gray-600">MW Instalados</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-emerald-600 mb-2">64M</div>
            <div className="text-gray-600">Toneladas CO2 Evitadas</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-emerald-600 mb-2">100%</div>
            <div className="text-gray-600">Satisfação Garantida</div>
          </div>
        </div>
      </div>
    </section>
  );
}
