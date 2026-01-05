
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERT_NAME, IMAGES, PROFESSION } from '../constants';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ChoiceScreenProps {
  onStartQuiz: () => void;
  onGoToSite: () => void;
}

const ChoiceScreen: React.FC<ChoiceScreenProps> = ({ onStartQuiz, onGoToSite }) => {
  return (
    <div className="flex flex-col md:flex-row items-stretch min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Imagem Proeminente - Altura reduzida no mobile para 42vh */}
      <div className="relative h-[42vh] md:h-screen md:w-1/2 w-full overflow-hidden shrink-0">
        <img 
          src={IMAGES.hero} 
          alt={EXPERT_NAME} 
          className="w-full h-full object-cover object-top md:object-center" 
        />
        {/* Overlay para suavizar integração no mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent md:bg-black/10" />
        
        <div className="absolute bottom-6 left-8 hidden md:block">
          <h2 className="font-signature text-7xl text-[#d4af37] drop-shadow-2xl">{EXPERT_NAME}</h2>
          <p className="text-white/60 uppercase tracking-[0.4em] text-sm mt-2 ml-2">{PROFESSION}</p>
        </div>
      </div>
      
      {/* Área de Ação - Espaçamento mais denso para mobile */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-16 lg:p-24 bg-[#0a0a0a] relative">
        {/* Efeito de luz de fundo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#d4af37]/5 blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-6 md:space-y-10 relative z-10 text-center md:text-left"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-widest mx-auto md:mx-0">
              <Sparkles className="w-3 h-3" /> Exclusividade
            </div>
            <h1 className="text-2xl lg:text-5xl font-serif font-bold text-white leading-tight">
              Sua jornada de auto-estima começa aqui.
            </h1>
            <p className="text-gray-400 text-sm md:text-lg leading-relaxed">
              Gostaria de uma análise personalizada ou prefere conhecer meu portfólio completo?
            </p>
          </div>
          
          <div className="space-y-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onStartQuiz}
              className="group w-full py-5 bg-[#d4af37] text-white rounded-2xl font-bold text-lg shadow-[0_10px_25px_rgba(212,175,55,0.2)] flex items-center justify-center gap-3 hover:bg-[#b8952d] transition-all"
            >
              Fazer Avaliação Digital
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <button 
              onClick={onGoToSite}
              className="w-full py-4 bg-white/5 border border-white/10 text-gray-500 rounded-2xl font-medium text-[10px] hover:bg-white/10 hover:text-white transition-all uppercase tracking-[0.2em]"
            >
              Acessar site diretamente
            </button>
          </div>

          <div className="pt-4 flex flex-col items-center md:items-start gap-4 opacity-30">
            <p className="text-[9px] uppercase tracking-[0.3em] font-bold">Dra. Márjori Zamprogno • Vitória, ES</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChoiceScreen;
