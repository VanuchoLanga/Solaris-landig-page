import { Zap, Activity, ChartBar, Wrench, Shield, HeadphonesIcon, Users, Award } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Zap,
      title: "Consultoria Energética",
      description:
        "Análise completa do seu consumo energético e dimensionamento ideal do sistema solar para máxima economia e eficiência.",
      link: "#",
    },
    {
      icon: Wrench,
      title: "Instalação Profissional",
      description:
        "Equipe técnica certificada e experiente realiza a instalação completa com os mais altos padrões de qualidade e segurança.",
      link: "#",
    },
    {
      icon: Activity,
      title: "Monitoramento Inteligente",
      description:
        "Sistema de monitoramento em tempo real via aplicativo. Acompanhe a geração de energia e economia de qualquer lugar.",
      link: "#",
    },
    {
      icon: Shield,
      title: "Garantia Estendida",
      description:
        "Garantia de até 25 anos nos equipamentos e 5 anos na mão de obra. Sua tranquilidade é nossa prioridade.",
      link: "#",
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte Técnico 24/7",
      description:
        "Nossa equipe de suporte está disponível 24 horas por dia, 7 dias por semana para atender qualquer necessidade.",
      link: "#",
    },
    {
      icon: ChartBar,
      title: "Manutenção Preventiva",
      description:
        "Programa completo de manutenção preventiva para garantir máxima eficiência e vida útil do seu sistema solar.",
      link: "#",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Máxima Eficiência",
      description:
        "Nossos painéis solares atingem taxas de eficiência líderes de mercado, convertendo mais luz solar em energia utilizável.",
      stat: "22%+",
      statLabel: "Eficiência",
    },
    {
      icon: ChartBar,
      title: "Economia de Longo Prazo",
      description:
        "Reduza suas contas de eletricidade em até 95% e tenha um retorno rápido do investimento em sistemas solares.",
      stat: "95%",
      statLabel: "Economia",
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte Completo",
      description:
        "Nossa equipe dedicada está sempre disponível para ajudar com quaisquer dúvidas ou necessidades de manutenção.",
      stat: "24/7",
      statLabel: "Disponível",
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: "15+ Anos de Experiência",
      description: "Expertise comprovada em milhares de projetos solares bem-sucedidos",
    },
    {
      icon: Users,
      title: "120k+ Clientes Satisfeitos",
      description: "A confiança de mais de 120 mil clientes em todo o Brasil",
    },
    {
      icon: Shield,
      title: "Certificações Internacionais",
      description: "Equipamentos certificados pelas principais entidades mundiais",
    },
    {
      icon: ChartBar,
      title: "ROI Comprovado",
      description: "Retorno do investimento garantido em 4 a 6 anos",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Nossos Serviços
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Eficiência Energética e
            <span className="block text-emerald-600">Economia Garantida</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
            Nossos serviços abrangentes são projetados para maximizar sua economia de energia
            enquanto minimizam o impacto ambiental. Fornecemos soluções completas adaptadas às suas
            necessidades específicas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-emerald-200 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <span className="text-emerald-600 inline-flex items-center gap-2 group-hover:gap-3 transition-all font-medium">
                  Saiba Mais
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Por Que Escolher a Solis?</h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Somos líderes em energia solar com diferenciais que garantem sua satisfação
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-emerald-200 hover:shadow-xl transition-all"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-emerald-600">{benefit.stat}</div>
                      <div className="text-sm text-gray-500">{benefit.statLabel}</div>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Nossos Diferenciais</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
