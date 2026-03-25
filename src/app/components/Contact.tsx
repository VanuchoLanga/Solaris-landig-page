import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full text-sm mb-6 font-semibold">
            Entre em Contato
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Pronto Para Começar Sua
            <span className="block text-emerald-600">Jornada Solar?</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Nossa equipe de especialistas está pronta para ajudá-lo a encontrar a melhor solução em
            energia solar. Entre em contato e receba um orçamento personalizado sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left - Contact Information */}
          <div>
            {/* Contact Cards */}
            <div className="space-y-6 mb-8">
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 border-2 border-emerald-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Telefone</h4>
                    <p className="text-gray-600 mb-3">Ligue para nossa central de atendimento</p>
                    <div className="space-y-1">
                      <p className="text-emerald-600 font-semibold text-lg">(11) 3456-7890</p>
                      <p className="text-emerald-600 font-semibold text-lg">(11) 98765-4321</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">E-mail</h4>
                    <p className="text-gray-600 mb-3">Envie sua mensagem ou dúvida</p>
                    <div className="space-y-1">
                      <p className="text-blue-600 font-semibold">contato@solis.com.br</p>
                      <p className="text-blue-600 font-semibold">orcamento@solis.com.br</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border-2 border-purple-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Endereço</h4>
                    <p className="text-gray-600 mb-3">Visite nosso escritório</p>
                    <p className="text-purple-600 font-semibold">
                      Av. Paulista, 1000 - 10º Andar
                      <br />
                      Bela Vista, São Paulo - SP
                      <br />
                      CEP: 01310-100
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-8 border-2 border-amber-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Horário de Atendimento</h4>
                    <div className="space-y-1 text-gray-600">
                      <p>Segunda a Sexta: 8h às 18h</p>
                      <p>Sábado: 9h às 13h</p>
                      <p className="text-amber-600 font-semibold">Domingo: Fechado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-10 border-2 border-gray-100">
            <h3 className="text-2xl font-bold mb-6">Solicite um Orçamento Gratuito</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 98765-4321"
                    className="w-full"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full"
                  required
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  Cidade *
                </label>
                <Input
                  id="city"
                  type="text"
                  placeholder="Sua cidade"
                  className="w-full"
                  required
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Serviço *
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="">Selecione uma opção</option>
                  <option value="residencial">Residencial</option>
                  <option value="comercial">Comercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="armazenamento">Armazenamento de Energia</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <Textarea
                  id="message"
                  placeholder="Conte-nos sobre seu projeto ou dúvidas..."
                  className="w-full min-h-[120px]"
                  rows={4}
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  required
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  Concordo em receber comunicações da Solis Energia e aceito a{" "}
                  <a href="#" className="text-emerald-600 hover:underline">
                    Política de Privacidade
                  </a>
                  .
                </label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
              >
                <Send className="mr-2 w-5 h-5" />
                Enviar Solicitação
              </Button>

              <p className="text-sm text-gray-500 text-center">
                Responderemos em até 24 horas úteis
              </p>
            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Pronto para economizar?</h3>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Agende uma visita técnica gratuita e descubra quanto você pode economizar com energia
            solar.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              Agendar Visita Gratuita
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              Simular Economia
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
