import { Button } from "./ui/button";
import { ArrowRight, Play, TrendingUp, Award, Users } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 md:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1756542713155-94f62d47d1b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHNvbGFyJTIwcGFuZWxzJTIwcm9vZiUyMHJlc2lkZW50aWFsfGVufDF8fHx8MTc3NDM2Mzk1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Casa moderna com painéis solares no telhado"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full px-4 py-2 mb-6">
              <Award className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-100 text-sm">
                Líderes em Energia Solar no Brasil
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
              Energia Solar para um
              <span className="block text-emerald-400">Planeta Sustentável</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              Aproveite o poder do sol com nossas soluções inovadoras em energia solar.
              Reduza seus custos e contribua para um futuro mais verde e sustentável.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all"
              >
                Solicitar Orçamento Gratuito
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              >
                <Play className="mr-2 w-5 h-5" />
                Assistir Vídeo
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-white text-lg font-bold">+500%</div>
                  <div className="text-white/70 text-sm">ROI Médio</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-white text-lg font-bold">15k+</div>
                  <div className="text-white/70 text-sm">Clientes Felizes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 cursor-pointer">
                <div className="text-5xl text-white mb-3 font-bold">64m</div>
                <div className="text-white/80 text-lg">Toneladas de CO2 Reduzidas</div>
                <div className="mt-4 flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+25% este ano</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 cursor-pointer">
                <div className="text-5xl text-white mb-3 font-bold">315</div>
                <div className="text-white/80 text-lg">Megawatts de Potência</div>
                <div className="mt-4 flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+40% este ano</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 cursor-pointer">
                <div className="text-5xl text-white mb-3 font-bold">120k</div>
                <div className="text-white/80 text-lg">Clientes Satisfeitos</div>
                <div className="mt-4 flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+15% este ano</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 cursor-pointer">
                <div className="text-5xl text-white mb-3 font-bold">98%</div>
                <div className="text-white/80 text-lg">Taxa de Satisfação</div>
                <div className="mt-4 flex items-center gap-2 text-emerald-400">
                  <Award className="w-4 h-4" />
                  <span className="text-sm">5 estrelas</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="grid grid-cols-3 gap-4 mt-12 lg:hidden">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-3xl text-white mb-1 font-bold">64m</div>
            <div className="text-white/80 text-xs">Toneladas CO2</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-3xl text-white mb-1 font-bold">315</div>
            <div className="text-white/80 text-xs">Megawatts</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-3xl text-white mb-1 font-bold">120k</div>
            <div className="text-white/80 text-xs">Clientes</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors cursor-pointer">
          <span className="text-sm">Role para baixo</span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}