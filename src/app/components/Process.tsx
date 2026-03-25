import { ClipboardCheck, Calculator, Wrench, CheckCircle2, Phone, FileText } from "lucide-react";

export function Process() {
  const steps = [
    {
      number: "01",
      icon: Phone,
      title: "Contato Inicial",
      description:
        "Entre em contato conosco por telefone, WhatsApp ou site. Nossa equipe está pronta para atendê-lo.",
      color: "emerald",
    },
    {
      number: "02",
      icon: ClipboardCheck,
      title: "Visita Técnica",
      description:
        "Agendamos uma visita técnica gratuita para avaliar sua propriedade e necessidades energéticas.",
      color: "blue",
    },
    {
      number: "03",
      icon: Calculator,
      title: "Proposta Personalizada",
      description:
        "Elaboramos uma proposta detalhada com simulação de economia e retorno do investimento.",
      color: "purple",
    },
    {
      number: "04",
      icon: FileText,
      title: "Documentação",
      description:
        "Cuidamos de toda a documentação e aprovação junto à concessionária de energia.",
      color: "amber",
    },
    {
      number: "05",
      icon: Wrench,
      title: "Instalação",
      description:
        "Nossa equipe técnica certificada realiza a instalação completa em poucos dias.",
      color: "rose",
    },
    {
      number: "06",
      icon: CheckCircle2,
      title: "Ativação e Suporte",
      description:
        "Sistema ativado e você já começa a economizar. Suporte contínuo 24/7 sempre disponível.",
      color: "emerald",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      emerald: {
        bg: "bg-emerald-100",
        text: "text-emerald-600",
        border: "border-emerald-200",
      },
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        border: "border-blue-200",
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        border: "border-purple-200",
      },
      amber: {
        bg: "bg-amber-100",
        text: "text-amber-600",
        border: "border-amber-200",
      },
      rose: {
        bg: "bg-rose-100",
        text: "text-rose-600",
        border: "border-rose-200",
      },
    };
    return colors[color];
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Processo Simplificado
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Como Funciona Nosso
            <span className="block text-emerald-600">Processo de Instalação</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Do primeiro contato até a ativação do seu sistema solar, cuidamos de tudo com
            profissionalismo e transparência em cada etapa do processo.
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {/* Connection Lines - Desktop */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = getColorClasses(step.color);

              return (
                <div
                  key={index}
                  className="relative group"
                >
                  {/* Step Card */}
                  <div className="bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-emerald-200 hover:shadow-2xl transition-all h-full">
                    {/* Number Badge */}
                    <div className={`absolute -top-4 -right-4 w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center font-bold ${colors.text} text-lg shadow-lg border-4 border-white`}>
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-8 h-8 ${colors.text}`} />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <svg
                        className="w-6 h-6 text-gray-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Stats */}
        <div className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">24h</div>
              <div className="text-emerald-100">Resposta Inicial</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">48h</div>
              <div className="text-emerald-100">Visita Técnica</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">3-5</div>
              <div className="text-emerald-100">Dias de Instalação</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">30</div>
              <div className="text-emerald-100">Dias até Conexão</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
