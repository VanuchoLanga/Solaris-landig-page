import { MapPin, Globe, Building2, Factory } from "lucide-react";

export function WorldMap() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
              <Globe className="w-4 h-4" />
              Presença em +100 Países
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              O Verde É o Mundo da
              <span className="block text-emerald-600">Energia Solar</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              À medida que as tendências de sustentabilidade ganham força, empresas e residências
              estão descobrindo suas melhores opções no mundo da Energia Solar.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nossa presença global garante que energia limpa e renovável seja acessível a
              comunidades em todo o mundo, reduzindo pegadas de carbono e promovendo a
              responsabilidade ambiental.
            </p>

            {/* Mini Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">850+</div>
                <div className="text-sm text-gray-600">Projetos Residenciais</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Factory className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">350+</div>
                <div className="text-sm text-gray-600">Projetos Comerciais</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-amber-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">45</div>
                <div className="text-sm text-gray-600">Países Atendidos</div>
              </div>
            </div>
          </div>

          {/* Right Content - World Map */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-emerald-50 to-blue-50 rounded-3xl overflow-hidden relative shadow-2xl border border-gray-200">
              {/* Simplified World Map Illustration */}
              <svg
                className="w-full h-full opacity-30"
                viewBox="0 0 800 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Continents - Simplified shapes */}
                <path
                  d="M100 200 Q150 180 200 200 L220 240 L180 280 L120 260 Z"
                  fill="#10b981"
                  opacity="0.3"
                />
                <path
                  d="M240 180 Q300 160 360 180 L380 240 L340 300 L280 280 L240 240 Z"
                  fill="#10b981"
                  opacity="0.3"
                />
                <path
                  d="M400 220 Q480 200 560 220 L580 280 L520 340 L440 320 L400 280 Z"
                  fill="#10b981"
                  opacity="0.3"
                />
                <path
                  d="M200 320 Q260 300 320 320 L340 380 L280 420 L220 400 Z"
                  fill="#10b981"
                  opacity="0.3"
                />
                <path
                  d="M600 260 Q660 240 720 260 L740 320 L680 360 L620 340 Z"
                  fill="#10b981"
                  opacity="0.3"
                />
                
                {/* Connection Lines */}
                <path
                  d="M150 230 Q300 200 450 240"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                <path
                  d="M300 240 Q400 220 650 280"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                <path
                  d="M240 350 Q400 320 660 300"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
              </svg>

              {/* Location Markers with Tooltips */}
              <div className="absolute top-[35%] left-[20%] group">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute top-0 left-0 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-40" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                      América do Sul
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-4 border-transparent border-t-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-[30%] left-[45%] group">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute top-0 left-0 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-40" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                      Europa
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-4 border-transparent border-t-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-[40%] left-[70%] group">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute top-0 left-0 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-40" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                      Ásia-Pacífico
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-4 border-transparent border-t-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-[55%] left-[35%] group">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute top-0 left-0 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-40" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                      África
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-4 border-transparent border-t-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-[25%] left-[15%] group">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-lg cursor-pointer hover:scale-110 transition-transform" />
                  <div className="absolute top-0 left-0 w-8 h-8 bg-red-500 rounded-full animate-ping opacity-40" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                      América do Norte
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                        <div className="border-4 border-transparent border-t-gray-900" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute top-6 right-6 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 max-w-[200px]">
                <div className="text-4xl font-bold text-emerald-600 mb-2">100+</div>
                <div className="text-sm text-gray-600">Países com Projetos Ativos</div>
                <div className="mt-3 flex items-center gap-2 text-xs text-emerald-600">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
                  <span>Expandindo globalmente</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
