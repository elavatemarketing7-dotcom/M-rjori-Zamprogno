
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERT_NAME } from '../constants';
import { Sparkles } from 'lucide-react';

const AnalyzingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[60] bg-[#0a0a0a] flex flex-col items-center justify-center p-8">
      {/* Luz de fundo pulsante */}
      <motion.div 
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute w-64 h-64 bg-[#d4af37]/20 blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-xs space-y-12 text-center">
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center"
          >
            <Sparkles className="text-[#d4af37] w-8 h-8 animate-pulse" />
          </motion.div>
          
          <h2 className="text-3xl font-serif font-bold text-white italic">
            Analisando...
          </h2>
          
          <p className="text-gray-400 text-sm font-medium uppercase tracking-[0.2em]">
            Criando seu perfil exclusivo
          </p>
        </div>

        {/* Container da Barra de Progresso */}
        <div className="space-y-4">
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-[#b8952d] via-[#d4af37] to-[#b8952d] shadow-[0_0_15px_rgba(212,175,55,0.5)]"
            />
          </div>
          
          <div className="flex justify-center">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] text-[#d4af37] font-bold uppercase tracking-[0.3em]"
            >
              Método {EXPERT_NAME.split(' ')[0]}
            </motion.p>
          </div>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-gray-500 text-xs italic"
        >
          Aguarde um instante enquanto processamos suas respostas.
        </motion.p>
      </div>
    </div>
  );
};

export default AnalyzingScreen;
