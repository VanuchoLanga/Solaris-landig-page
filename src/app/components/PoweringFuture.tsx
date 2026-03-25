import { Button } from "./ui/button";
import { Check, Zap, Shield, Leaf } from "lucide-react";

export function PoweringFuture() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1689806262905-dd027fa08e09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHN1bnNldCUyMGdvbGRlbiUyMGhvdXJ8ZW58MXx8fHwxNzc0MzYyNTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Painéis solares ao pôr do sol"
              className="rounded-3xl w-full h-[600px] object-cover shadow-2xl"
            />

            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500 rounded-3xl opacity-10 -z-10" />
            <div className="absolute -top-8 -right-8 w-40 h-40 bg-amber-400 rounded-3xl opacity-10 -z-10" />
            
            {/* Circular Stats Overlay */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden xl:block">
              <div className="relative w-72 h-72">
                {/* Main Circle */}
                <div className="absolute inset-0 rounded-full bg-white shadow-2xl flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    {/* Background circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="6"
                    />
                    {/* Progress circle - 72% */}
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="url(#gradient1)"
                      strokeWidth="6"
                      strokeDasharray="263.89"
                      strokeDashoffset="73.89"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-5xl font-bold text-gray-900">72%</span>
                    <span className="text-sm text-gray-600 mt-1">Eficiência</span>
                    <span className="text-xs text-gray-500 mt-1">Máxima</span>
                  </div>
                </div>

                {/* Small stats bubbles */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl px-5 py-3 shadow-xl">
                  <div className="text-xs text-white/80">Energia Solar</div>
                  <div className="text-lg font-bold text-white">89%</div>
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl px-5 py-3 shadow-xl">
                  <div className="text-xs text-white/80">Energia Verde</div>
                  <div className="text-lg font-bold text-white">95%</div>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 -left-6 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl px-4 py-3 shadow-xl">
                  <div className="text-xs text-white/80">Economia</div>
                  <div className="text-lg font-bold text-white">80%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
              <Zap className="w-4 h-4" />
              Tecnologia de Ponta
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Impulsionando Seu Futuro com
              <span className="block text-emerald-600">Energia Solar</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Somos dedicados a fornecer soluções solares de ponta que capacitam residências e
              empresas a aproveitar energia limpa e renovável. Nossa tecnologia avançada garante
              máxima eficiência e confiabilidade.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Tecnologia Avançada</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Painéis solares de última geração com as melhores taxas de eficiência do mercado,
                    garantindo máximo aproveitamento da energia solar.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Economia Garantida</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Reduza significativamente suas contas de energia com nossos sistemas solares
                    otimizados. ROI comprovado em até 4-6 anos.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Leaf className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Impacto Ambiental</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Faça uma contribuição positiva ao meio ambiente reduzindo emissões de carbono
                    e promovendo sustentabilidade.
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Benefits */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <h4 className="font-semibold text-lg mb-4">Benefícios Inclusos:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  "Garantia de 25 anos",
                  "Instalação profissional",
                  "Monitoramento 24/7",
                  "Manutenção preventiva",
                  "Suporte técnico dedicado",
                  "Financiamento facilitado"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg">
              Saiba Mais Sobre Nossas Soluções
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
