
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Instagram, Check } from 'lucide-react';
import { 
  EXPERT_NAME, PROFESSION, LOCATION, WHATSAPP_URL, 
  INSTAGRAM_URL, IMAGES, RESULTS_GALLERY, HEART_GALLERY, TRUST_CARDS, STEPS 
} from '../constants';
import Gallery from './Gallery';

interface LandingPageProps {
  isPreview?: boolean;
}

const LandingPage: React.FC<LandingPageProps> = ({ isPreview = false }) => {
  const handleCTA = () => {
    if (isPreview) return;
    window.open(WHATSAPP_URL, '_blank');
  };

  return (
    <div className={`w-full ${isPreview ? 'pointer-events-none select-none' : ''}`}>
      {/* Hero Section - Otimizada para Mobile e Desktop */}
      <section className="relative min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
        {/* Container da Imagem - Ocupa metade da tela no Desktop e o topo no Mobile */}
        <div className="relative h-[65vh] md:h-screen md:w-1/2 w-full overflow-hidden order-1 md:order-2">
          <img 
            src={IMAGES.hero} 
            alt={EXPERT_NAME} 
            className="w-full h-full object-cover object-top md:object-center transition-transform duration-1000 hover:scale-105" 
          />
          {/* Gradiente sutil para mobile para suavizar a transição com o conteúdo */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20 md:hidden" />
          
          {/* Assinatura Flutuante - Aparente apenas em resoluções maiores ou como detalhe */}
          <div className="absolute top-10 right-10 hidden md:block">
            <h2 className="font-signature text-6xl text-[#d4af37] drop-shadow-2xl">{EXPERT_NAME}</h2>
          </div>
        </div>

        {/* Container do Conteúdo - Texto e CTAs */}
        <div className="flex-1 bg-white px-6 py-12 md:py-20 -mt-16 md:mt-0 relative rounded-t-[3rem] md:rounded-none shadow-2xl md:shadow-none z-10 flex flex-col justify-center order-2 md:order-1 md:w-1/2 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-center md:text-left"
          >
            <div className="space-y-2">
              <span className="text-[#d4af37] font-bold uppercase tracking-[0.3em] text-xs">Expert em Harmonização</span>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight">
                Eu sou a Dra. <span className="text-[#d4af37]">{EXPERT_NAME.split(' ')[0]}</span> e vou revelar sua melhor versão.
              </h1>
            </div>
            
            <p className="text-gray-600 text-lg lg:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed">
              Especialista em realçar a beleza natural através da {PROFESSION} de alta precisão, focada em segurança e resultados elegantes.
            </p>
            
            <div className="pt-4 space-y-4 max-w-md mx-auto md:mx-0">
              <button 
                onClick={handleCTA}
                className="w-full py-5 bg-[#d4af37] text-white rounded-2xl font-bold text-xl shadow-[0_15px_30px_rgba(212,175,55,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-[#b8952d]"
              >
                <MessageCircle className="w-6 h-6" /> Agendar consulta no WhatsApp
              </button>
              <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                <Check className="w-4 h-4 text-[#d4af37]" />
                <p className="text-xs font-medium uppercase tracking-widest italic">
                  Avaliação personalizada sem compromisso
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Authority Section - Proeminência Visual da Expert */}
      <section className="py-24 px-6 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-5/12 relative">
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl transform md:-rotate-3 transition-transform hover:rotate-0 duration-500">
              <img src={IMAGES.authority2} alt="Márjori em atendimento" className="w-full h-full object-cover" />
            </div>
            {/* Detalhe decorativo */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-3xl -z-10" />
          </div>
          
          <div className="w-full md:w-7/12 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#d4af37] uppercase tracking-[0.4em]">Autoridade Pessoal</h3>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">Ciência, Arte e a Busca pelo Equilíbrio Facial.</h2>
            </div>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Minha trajetória é guiada pelo respeito à individualidade de cada paciente. Acredito que a verdadeira harmonização facial é invisível aos olhos destreinados, mas perceptível na autoconfiança renovada de quem se olha no espelho.
              </p>
              <p>
                Não entrego apenas procedimentos; entrego um método exclusivo que prioriza a anatomia real e a segurança biológica em cada etapa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                "Resultados Ultra-Naturais",
                "Materiais Padrão Ouro",
                "Segurança e Protocolos Médicos",
                "Acompanhamento Premium"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-800 font-semibold bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="bg-[#d4af37] p-1 rounded-full">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galeria 1: PROVAS SOCIAIS (ANTES E DEPOIS) */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-sm font-bold text-[#d4af37] uppercase tracking-[0.5em]">O Poder da Transformação</h3>
            <h2 className="text-4xl font-serif font-bold text-gray-900">Resultados Que Falam por Si</h2>
            <div className="w-24 h-1.5 bg-[#d4af37] mx-auto rounded-full" />
          </div>
          
          <Gallery images={RESULTS_GALLERY} />
          
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest leading-relaxed">
              Nota importante: Os resultados exibidos são reais e pertencem a pacientes da Dra. Márjori. Cada face é única e os resultados podem variar conforme a resposta biológica individual.
            </p>
          </div>
        </div>
      </section>

      {/* Galeria 2: Harmonização Facial de 💚 - Mais "LifeStyle" e Expert */}
      <section className="py-24 px-6 bg-[#0a0a0a] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-[0.5em]">Feito com Paixão</h3>
            <h2 className="text-4xl font-serif font-bold text-white">Harmonização Facial de 💚</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
              Momentos de cuidado, bastidores e a entrega total de auto-estima que só quem ama o que faz consegue proporcionar.
            </p>
          </div>
          
          <Gallery images={HEART_GALLERY} />
        </div>
      </section>

      {/* Trust Cards */}
      <section className="py-24 px-6 bg-[#111] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif font-bold mb-6">Excelência em Cada Detalhe</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Por que centenas de pacientes confiam sua face à Dra. Márjori Zamprogno?</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_CARDS.map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] bg-gradient-to-br from-white/10 to-transparent border border-white/5 space-y-6 hover:border-[#d4af37]/30 transition-colors group"
              >
                <div className="transform transition-transform group-hover:scale-110 duration-300">
                  {card.icon}
                </div>
                <h4 className="text-xl font-bold group-hover:text-[#d4af37] transition-colors">{card.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intermediate CTA */}
      <section className="py-24 px-6 text-center bg-white relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl" />
        <div className="max-w-2xl mx-auto space-y-10 relative z-10">
          <h3 className="text-3xl lg:text-4xl font-serif font-bold leading-tight">Insegura sobre qual procedimento é ideal para você?</h3>
          <p className="text-gray-600 text-lg">
            Não se preocupe. A primeira consulta é justamente para traçarmos um diagnóstico preciso, com honestidade e sem pressão. Eu pessoalmente guiarei você.
          </p>
          <div className="pt-4">
            <button 
              onClick={handleCTA}
              className="px-12 py-6 bg-[#d4af37] text-white rounded-2xl font-bold text-xl shadow-2xl flex items-center justify-center gap-3 mx-auto hover:bg-[#b8952d] active:scale-95 transition-all"
            >
              Falar agora no WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-20">Sua Jornada de Transformação</h2>
          <div className="space-y-16">
            {STEPS.map((step, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left">
                <span className="text-6xl font-serif font-bold text-[#d4af37]/20 leading-none shrink-0">{step.number}</span>
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold text-gray-900">{step.title}</h4>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-xl">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Foco Total no Expert */}
      <section className="py-32 px-6 bg-[#0a0a0a] text-white text-center relative overflow-hidden">
        {/* Foto de fundo estilizada */}
        <div className="absolute inset-0 opacity-20 grayscale pointer-events-none">
          <img src={IMAGES.authority1} alt="" className="w-full h-full object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-black/60" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-3xl mx-auto space-y-12"
        >
          <div className="space-y-4">
            <h2 className="text-5xl lg:text-6xl font-serif font-bold leading-tight">Chegou a hora de investir em você.</h2>
            <p className="text-gray-300 text-xl lg:text-2xl font-light">
              Realce sua beleza com a segurança de quem é especialista no que faz. Vamos conversar?
            </p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleCTA}
              className="w-full max-w-md py-7 bg-[#d4af37] text-white rounded-2xl font-bold text-2xl shadow-[0_0_50px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all mx-auto block"
            >
              Clique aqui para saber mais
            </button>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-[0.3em]">Agendamento Direto via WhatsApp</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center space-y-10">
          <div className="space-y-2">
            <p className="font-signature text-6xl text-[#d4af37]">{EXPERT_NAME}</p>
            <p className="text-sm text-gray-400 font-bold uppercase tracking-[0.5em]">{PROFESSION}</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 text-gray-600 font-medium">
            <div className="flex items-center justify-center gap-3 bg-gray-50 px-6 py-3 rounded-full">
              <MapPin className="w-5 h-5 text-[#d4af37]" />
              <span>{LOCATION}</span>
            </div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gray-50 px-6 py-3 rounded-full hover:bg-gray-100 transition-colors">
              <Instagram className="w-5 h-5 text-[#d4af37]" />
              <span>@dramarjorizamprogno</span>
            </a>
          </div>
          
          <div className="w-full max-w-xs h-px bg-gray-100" />
          
          <div className="text-[10px] text-gray-300 uppercase tracking-[0.3em] font-bold">
            © {new Date().getFullYear()} • DESIGN PREMIUM PARA {EXPERT_NAME.toUpperCase()}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Mobile Only) */}
      <div className="fixed bottom-8 right-8 z-50 md:hidden">
        <button 
          onClick={handleCTA}
          className="bg-[#25D366] text-white p-5 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center animate-bounce"
        >
          <MessageCircle className="w-8 h-8 fill-current" />
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
