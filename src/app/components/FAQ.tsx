import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quanto custa um sistema de energia solar?",
      answer:
        "O custo de um sistema de energia solar varia de acordo com o tamanho da instalação e o consumo energético. Para residências, o investimento médio fica entre R$ 15.000 a R$ 35.000. Oferecemos diversas opções de financiamento que facilitam o pagamento em até 120 vezes. Agende uma visita técnica gratuita para receber um orçamento personalizado.",
    },
    {
      question: "Quanto tempo leva para instalar os painéis solares?",
      answer:
        "O processo completo de instalação geralmente leva de 3 a 5 dias úteis, dependendo da complexidade e tamanho do sistema. Após a instalação física, é necessário aguardar a aprovação da concessionária de energia para a conexão à rede, o que pode levar de 30 a 60 dias. Durante todo o processo, nossa equipe acompanha cada etapa para garantir agilidade.",
    },
    {
      question: "Qual é a economia real na conta de luz?",
      answer:
        "A economia na conta de luz pode chegar a 95% do valor atual. A economia exata depende de fatores como: consumo mensal, tarifa da concessionária, tamanho do sistema instalado e irradiação solar da região. Em média, nossos clientes economizam entre 80% e 95% mensalmente. Fornecemos uma simulação detalhada antes da instalação.",
    },
    {
      question: "Os painéis solares funcionam em dias nublados ou chuvosos?",
      answer:
        "Sim! Os painéis solares continuam gerando energia mesmo em dias nublados, embora com eficiência reduzida (geralmente 10-25% da capacidade). Em dias de chuva, a produção é menor, mas não para completamente. É por isso que o sistema é dimensionado considerando as variações climáticas ao longo do ano, garantindo economia consistente.",
    },
    {
      question: "Qual é a vida útil dos painéis solares?",
      answer:
        "Os painéis solares de alta qualidade têm vida útil de 25 a 30 anos ou mais. Nossa garantia cobre 25 anos para os painéis, com garantia de eficiência mínima de 80% após esse período. Os inversores têm garantia de 5 a 10 anos. Com manutenção adequada, o sistema pode durar ainda mais tempo.",
    },
    {
      question: "É necessário fazer manutenção nos painéis solares?",
      answer:
        "A manutenção é mínima e simples. Recomendamos limpeza dos painéis a cada 6 meses (ou mais frequente em áreas com muita poeira) e inspeção anual do sistema. A chuva naturalmente limpa os painéis na maioria dos casos. Oferecemos planos de manutenção preventiva que incluem limpeza, inspeção e monitoramento contínuo do desempenho.",
    },
    {
      question: "O que acontece durante quedas de energia da rede?",
      answer:
        "Em sistemas conectados à rede (grid-tie), os painéis param de gerar energia durante quedas de luz por questões de segurança. No entanto, oferecemos sistemas com baterias de backup que mantêm equipamentos essenciais funcionando durante apagões. Essa solução é ideal para quem precisa de energia ininterrupta.",
    },
    {
      question: "Existem linhas de financiamento disponíveis?",
      answer:
        "Sim! Trabalhamos com diversas linhas de financiamento especializadas em energia solar, com taxas reduzidas e prazos de até 120 meses. Muitos bancos oferecem condições especiais para energia renovável. Também aceitamos cartão de crédito, PIX e parcelamento direto. Nossa equipe ajuda a encontrar a melhor opção de pagamento para você.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
              Perguntas Frequentes
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Dúvidas Sobre
              <span className="block text-emerald-600">Energia Solar?</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Separamos as perguntas mais comuns dos nossos clientes. Se sua dúvida não estiver
              aqui, entre em contato conosco - será um prazer ajudar!
            </p>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-emerald-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Ligue para nós</div>
                    <div className="font-bold text-lg text-gray-900">(11) 3456-7890</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Envie um e-mail</div>
                    <div className="font-bold text-lg text-gray-900">contato@solis.com.br</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">WhatsApp</div>
                    <div className="font-bold text-lg text-gray-900">(11) 98765-4321</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden hover:border-emerald-200 transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left"
                >
                  <span className="font-semibold text-gray-900 text-lg flex-1">
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      openIndex === index
                        ? "bg-emerald-600 text-white rotate-180"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {openIndex === index ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
