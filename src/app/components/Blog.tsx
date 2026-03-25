import { ArrowRight, Calendar, User, Clock, TrendingUp } from "lucide-react";

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Motivos para Adotar Energia Solar em 2026: Rumo a um Futuro Mais Verde",
      author: "Sarah Mitchell",
      date: "15 de Março, 2026",
      readTime: "8 min",
      category: "Sustentabilidade",
      image: "https://images.unsplash.com/photo-1737280361800-56204a9c3cdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVuZXJneSUyMHJlbmV3YWJsZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0MzM3NzM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Descubra os motivos convincentes pelos quais a energia solar é a escolha inteligente para proprietários e empresas em 2026. Do retorno financeiro ao impacto ambiental positivo.",
      trending: true,
    },
    {
      id: 2,
      title: "Como a Energia Solar Pode Economizar Seu Dinheiro a Longo Prazo",
      author: "Michael Chen",
      date: "10 de Março, 2026",
      readTime: "6 min",
      category: "Economia",
      image: "https://images.unsplash.com/photo-1604062604180-60878425cd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHRlY2hub2xvZ3klMjBjbG9zZXVwfGVufDF8fHx8MTc3NDM2MjU3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Aprenda sobre os benefícios financeiros da energia solar e como ela pode reduzir drasticamente suas contas de serviços públicos com análises detalhadas de ROI.",
      trending: false,
    },
    {
      id: 3,
      title: "Instalação de Painéis Solares: O Que Você Precisa Saber Antes de Começar",
      author: "Emily Rodriguez",
      date: "5 de Março, 2026",
      readTime: "10 min",
      category: "Guias",
      image: "https://images.unsplash.com/photo-1767022089565-68e6a8974c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kJTIwZW5lcmd5JTIwdHVyYmluZXMlMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc3NDM2MjU3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Um guia completo para entender o processo de instalação solar e preparar sua propriedade com dicas práticas e informações essenciais.",
      trending: false,
    },
    {
      id: 4,
      title: "Tecnologias Emergentes em Energia Solar Para 2026",
      author: "Dr. Roberto Santos",
      date: "28 de Fevereiro, 2026",
      readTime: "7 min",
      category: "Tecnologia",
      image: "https://images.unsplash.com/photo-1689806262905-dd027fa08e09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHN1bnNldCUyMGdvbGRlbiUyMGhvdXJ8ZW58MXx8fHwxNzc0MzYyNTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Explore as últimas inovações tecnológicas em painéis solares, baterias de armazenamento e sistemas inteligentes de gerenciamento de energia.",
      trending: true,
    },
    {
      id: 5,
      title: "Manutenção de Sistemas Solares: Dicas para Máxima Eficiência",
      author: "Ana Paula Lima",
      date: "22 de Fevereiro, 2026",
      readTime: "5 min",
      category: "Manutenção",
      image: "https://images.unsplash.com/photo-1700529289398-dd313f11c9cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW5zdGFsbGF0aW9uJTIwcm9vZiUyMHdvcmtlcnN8ZW58MXx8fHwxNzc0MzYzMTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Mantenha seu sistema solar funcionando com eficiência máxima com estas dicas práticas de manutenção preventiva e cuidados essenciais.",
      trending: false,
    },
    {
      id: 6,
      title: "Incentivos Governamentais para Energia Solar no Brasil",
      author: "Carlos Eduardo",
      date: "18 de Fevereiro, 2026",
      readTime: "9 min",
      category: "Legislação",
      image: "https://images.unsplash.com/photo-1767429168282-dc38970e8d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHNvbGFyJTIwcGFuZWxzJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NDM2MzE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt:
        "Conheça todos os incentivos fiscais, linhas de financiamento e programas governamentais disponíveis para adoção de energia solar.",
      trending: false,
    },
  ];

  const categories = [
    "Todos",
    "Sustentabilidade",
    "Economia",
    "Tecnologia",
    "Guias",
    "Manutenção",
    "Legislação",
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Blog & Notícias
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Insights, Tendências e Dicas de
            <span className="block text-emerald-600">Especialistas da Indústria</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Mantenha-se informado com as últimas notícias, tendências e conselhos especializados no
            setor de energia renovável.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-5 py-2.5 rounded-full font-medium transition-all bg-gray-100 text-gray-700 hover:bg-emerald-100 hover:text-emerald-700"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl overflow-hidden border-2 border-emerald-100 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-[400px] lg:h-auto overflow-hidden">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Em Destaque
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-emerald-600 text-sm font-semibold mb-4">
                  {blogPosts[0].category}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{blogPosts[0].readTime} de leitura</span>
                  </div>
                </div>
                <button className="inline-flex items-center gap-2 text-emerald-600 font-semibold group">
                  Ler Artigo Completo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.slice(1).map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {post.trending && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Trending
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-600">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{post.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-tight">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                  <span className="text-emerald-600 inline-flex items-center gap-2 group-hover:gap-3 transition-all text-sm font-semibold">
                    Ler Mais
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full inline-flex items-center gap-3 transition-all shadow-lg hover:shadow-xl font-semibold">
            Ver Todos os Artigos
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Newsletter Section */}
        <div className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Receba Nossas Novidades</h3>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Inscreva-se em nossa newsletter e receba conteúdos exclusivos sobre energia solar,
            dicas de economia e novidades do setor.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-4 bg-white text-emerald-600 rounded-full font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap">
              Inscrever-se
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
