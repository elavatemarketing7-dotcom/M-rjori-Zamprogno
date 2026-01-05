
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, ArrowRight, XCircle } from 'lucide-react';
import { IMAGES } from '../constants';

interface ResultProps {
  onAction: (action: 'SEND_ASSESSMENT' | 'CONTINUE_SITE' | 'CHAT_DIRECT') => void;
  expertName: string;
}

const Result: React.FC<ResultProps> = ({ onAction, expertName }) => {
  return (
    <div className="h-screen w-full bg-[#0a0a0a] text-white flex flex-col items-center justify-between p-6 overflow-hidden relative">
      {/* Background Effect - Golden Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[60%] bg-[#d4af37]/10 blur-[100px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-sm flex flex-col h-full justify-center space-y-4"
      >
        {/* Header Compacto e Centralizado */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#d4af37] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-black mx-auto">
            <CheckCircle2 className="w-3 h-3" /> Perfil Compatível
          </div>
          <h1 className="text-2xl font-serif font-bold leading-tight">
            Você é a Paciente Ideal.
          </h1>
          <p className="text-gray-400 text-[12px] leading-relaxed px-4">
            Com base nas suas respostas, o Método da <span className="text-[#d4af37] font-bold">{expertName}</span> consegue entregar exatamente a naturalidade e segurança que você procura.
          </p>
        </div>

        {/* Foto do Herói - Centralizada e com Moldura Premium */}
        <div className="flex justify-center w-full">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-[32vh] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-2 border-[#d4af37]/20"
          >
            <img 
              src={IMAGES.authority1} 
              alt={expertName} 
              className="w-full h-full object-cover object-center" 
            />
            {/* Overlay Gradiente na Base da Foto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
               <p className="font-signature text-3xl text-[#d4af37] drop-shadow-lg">{expertName}</p>
            </div>
          </motion.div>
        </div>

        {/* Grupo de Ação - 3 Botões Compactos */}
        <div className="flex flex-col gap-3 w-full pt-2">
          {/* Botão 1 - Enviar Avaliação */}
          <motion.button 
            whileTap={{ scale: 0.97 }}
            onClick={() => onAction('SEND_ASSESSMENT')}
            className="w-full py-4 bg-[#d4af37] text-black rounded-2xl font-bold text-sm shadow-[0_10px_20px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2 animate-pulse"
          >
            <ArrowRight className="w-4 h-4" /> 1- Enviar minha avaliação a DRA
          </motion.button>
          
          {/* Botão 2 - WhatsApp Sem Compromisso */}
          <motion.button 
            whileTap={{ scale: 0.97 }}
            onClick={() => onAction('CHAT_DIRECT')}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#d4af37]" /> 2- Chamar no WhatsApp sem compromisso
          </motion.button>

          {/* Botão 3 - Continuar no Site */}
          <motion.button 
            whileTap={{ scale: 0.97 }}
            onClick={() => onAction('CONTINUE_SITE')}
            className="w-full py-2 bg-transparent rounded-xl font-medium text-[10px] uppercase tracking-widest text-gray-500 flex items-center justify-center gap-1 opacity-70"
          >
            <XCircle className="w-3 h-3" /> 3- Não enviar e continuar no site
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Result;
