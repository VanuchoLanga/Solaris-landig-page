import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "João Davidson",
      role: "CEO, GreenTech Indústrias",
      image: "https://images.unsplash.com/photo-1762958266463-6af778b56beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHNvbGFyJTIwZW5lcmd5fGVufDF8fHx8MTc3NDM2MjU3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Mudar para energia solar com a Solis foi a melhor decisão para nosso negócio. Não apenas reduzimos significativamente nossos custos de energia, mas também estamos orgulhosos de contribuir para um futuro mais sustentável. O processo de instalação foi impecável e a equipe tem sido incrivelmente prestativa.",
      rating: 5,
      company: "GreenTech",
      savings: "85%",
      location: "São Paulo, SP",
    },
    {
      id: 2,
      name: "Maria Silva",
      role: "Proprietária de Residência",
      image: "https://images.unsplash.com/photo-1657000488721-4697b5803820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhvbWUlMjBzdXN0YWluYWJsZXxlbnwxfHx8fDE3NzQzNjMxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Estou extremamente satisfeita com a instalação dos painéis solares em minha casa. A conta de luz caiu drasticamente e o sistema funciona perfeitamente. A equipe da Solis foi muito profissional e explicou tudo detalhadamente. Recomendo fortemente!",
      rating: 5,
      company: "Residência",
      savings: "92%",
      location: "Rio de Janeiro, RJ",
    },
    {
      id: 3,
      name: "Carlos Mendes",
      role: "Diretor Comercial",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3NDI3NjY5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Nossa empresa economizou mais de 80% nos custos de energia após a instalação do sistema solar. O retorno sobre o investimento foi muito mais rápido do que esperávamos. O suporte contínuo e o monitoramento em tempo real são excepcionais.",
      rating: 5,
      company: "Tech Solutions SA",
      savings: "88%",
      location: "Belo Horizonte, MG",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-bold">{currentTestimonial.name}</div>
                      <div className="text-white/80">{currentTestimonial.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-emerald-400">
                        {currentTestimonial.savings}
                      </div>
                      <div className="text-sm text-white/80">Economia</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/70">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{currentTestimonial.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Quote */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl">
              <Quote className="w-12 h-12 text-white fill-white" />
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl hover:bg-emerald-50 transition-colors pointer-events-auto group"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-emerald-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl hover:bg-emerald-50 transition-colors pointer-events-auto group"
              >
                <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-emerald-600" />
              </button>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
              Depoimentos
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              O Que Dizem Nossos
              <span className="block text-emerald-600">Clientes Satisfeitos</span>
            </h2>

            {/* Testimonial Card */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl mb-8 border-2 border-gray-100">
              <div className="flex gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed italic">
                "{currentTestimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 text-xl font-bold">
                    {currentTestimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <div className="text-gray-900 font-bold text-lg">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-gray-500">{currentTestimonial.role}</div>
                  <div className="text-gray-400 text-sm">{currentTestimonial.company}</div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 border-2 border-emerald-100">
                <div className="text-4xl font-bold text-emerald-600 mb-2">4.9</div>
                <div className="text-sm text-gray-600">Avaliação Média</div>
                <div className="flex gap-0.5 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border-2 border-blue-100">
                <div className="text-4xl font-bold text-blue-600 mb-2">2.5k+</div>
                <div className="text-sm text-gray-600">Clientes Felizes</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-100">
                <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex gap-2 mt-8 justify-center lg:justify-start">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-emerald-600" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
