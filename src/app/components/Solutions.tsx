import { Home, Building2, Factory, Battery, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Solutions() {
  const solutions = [
    {
      id: 1,
      title: "Residencial",
      description: "Soluções completas para sua casa com economia de até 95% na conta de luz",
      icon: Home,
      features: ["Painéis de alta eficiência", "Instalação rápida", "Financiamento facilitado"],
      color: "emerald",
      image: "https://images.unsplash.com/photo-1767429168282-dc38970e8d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHNvbGFyJTIwcGFuZWxzJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NDM2MzE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 2,
      title: "Comercial",
      description: "Reduza custos operacionais e aumente a sustentabilidade do seu negócio",
      icon: Building2,
      features: ["Projetos personalizados", "ROI em 4-6 anos", "Certificação verde"],
      color: "blue",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3NDI3NjY5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 3,
      title: "Industrial",
      description: "Grandes instalações com máxima eficiência energética e economia",
      icon: Factory,
      features: ["Alta capacidade", "Monitoramento avançado", "Suporte 24/7"],
      color: "purple",
      image: "https://images.unsplash.com/flagged/photo-1574359980899-5cf19389d281?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGZhcm0lMjBpbnN0YWxsYXRpb24lMjB3b3JrZXJzfGVufDF8fHx8MTc3NDM2MjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 4,
      title: "Armazenamento",
      description: "Baterias de última geração para armazenar energia e usar quando precisar",
      icon: Battery,
      features: ["Autonomia energética", "Backup automático", "Controle inteligente"],
      color: "amber",
      image: "https://images.unsplash.com/photo-1766507679659-30076abc8c95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGJhdHRlcnklMjBzdG9yYWdlfGVufDF8fHx8MTc3NDM2MzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; gradient: string; hover: string }> = {
      emerald: {
        bg: "bg-emerald-100",
        text: "text-emerald-600",
        gradient: "from-emerald-500 to-emerald-700",
        hover: "hover:border-emerald-300",
      },
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        gradient: "from-blue-500 to-blue-700",
        hover: "hover:border-blue-300",
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        gradient: "from-purple-500 to-purple-700",
        hover: "hover:border-purple-300",
      },
      amber: {
        bg: "bg-amber-100",
        text: "text-amber-600",
        gradient: "from-amber-500 to-amber-700",
        hover: "hover:border-amber-300",
      },
    };
    return colors[color];
  };

  return (
    <section id="solutions" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Nossas Soluções
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Soluções Completas em
            <span className="block text-emerald-600">Energia Solar</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Oferecemos uma gama completa de soluções em energia solar para atender às necessidades
            específicas de cada cliente, desde residências até grandes indústrias.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            const colors = getColorClasses(solution.color);

            return (
              <div
                key={solution.id}
                className={`group bg-white rounded-3xl overflow-hidden border-2 border-gray-100 ${colors.hover} transition-all hover:shadow-2xl`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-6 left-6 w-16 h-16 bg-gradient-to-br ${colors.gradient} rounded-2xl flex items-center justify-center shadow-xl`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                          <div className={`w-2 h-2 rounded-full ${colors.text.replace("text-", "bg-")}`} />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className={`w-full group/btn border-2 ${colors.text} border-current hover:bg-current hover:text-white transition-all`}
                  >
                    Saiba Mais
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Não sabe qual solução é ideal para você?
          </h3>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Nossa equipe de especialistas está pronta para ajudar você a encontrar a melhor solução
            em energia solar para suas necessidades.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              Falar com Especialista
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              Calcular Economia
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
