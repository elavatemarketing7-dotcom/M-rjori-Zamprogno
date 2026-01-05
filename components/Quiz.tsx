
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { EXPERT_NAME, IMAGES } from '../constants';
import { QuizResponse } from '../types';

const QUESTIONS = [
  {
    id: 1,
    text: "O que você mais deseja melhorar em sua face hoje?",
    options: ["Naturalidade e rejuvenescimento", "Definição de contornos", "Volume nos lábios", "Aspecto cansado/olheiras"]
  },
  {
    id: 2,
    text: "Já realizou harmonização antes?",
    options: ["Sim, e adoro os resultados", "Sim, mas não tive boa experiência", "Não, seria minha primeira vez"]
  },
  {
    id: 3,
    text: "Qual seu maior receio hoje?",
    options: ["Ficar artificial", "Sentir dor", "Segurança dos materiais", "Tempo de recuperação"]
  },
  {
    id: 4,
    text: "Como você descreveria o seu estilo?",
    options: ["Minimalista e discreta", "Sofisticada e marcante", "Focada em resultados", "Sigo tendências"]
  }
];

interface QuizProps {
  onComplete: (responses: QuizResponse[]) => void;
  onExit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, onExit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);

  const handleOptionSelect = (option: string) => {
    const newResponses = [...responses, { question: QUESTIONS[currentStep].text, answer: option }];
    setResponses(newResponses);
    
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(newResponses);
    }
  };

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white w-full max-w-sm rounded-[2.2rem] shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
      >
        {/* Botão Fechar - Extra Compacto */}
        <button onClick={onExit} className="absolute top-2.5 right-4 z-30 p-1 hover:bg-gray-100 rounded-full transition-colors">
          <X className="w-4 h-4 text-gray-400" />
        </button>

        {/* Cabeçalho Minimalista com Moldura */}
        <div className="px-5 py-2.5 flex items-center gap-3 bg-gray-50/80 border-b border-gray-100 relative">
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full border-[1.5px] border-[#d4af37] p-0.5 shadow-sm overflow-hidden bg-white">
              <img 
                src={IMAGES.hero} 
                alt={EXPERT_NAME} 
                className="w-full h-full object-cover rounded-full object-top" 
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 border border-white rounded-full"></div>
          </div>
          
          <div className="flex flex-col justify-center">
            <h2 className="text-[9px] font-black tracking-[0.2em] text-[#d4af37] uppercase leading-none">
              {EXPERT_NAME}
            </h2>
            <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Avaliação em Tempo Real</p>
          </div>
        </div>

        {/* Barra de Progresso Fina */}
        <div className="h-1 w-full bg-gray-100">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-[#d4af37]"
          />
        </div>

        {/* Área de Conteúdo - Scrollable para telas muito pequenas */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-3"
            >
              <div className="space-y-0.5">
                <span className="text-[8px] font-bold text-gray-300 uppercase tracking-[0.3em]">{currentStep + 1} DE {QUESTIONS.length}</span>
                <h3 className="text-base font-serif font-bold text-gray-800 leading-snug">
                  {QUESTIONS[currentStep].text}
                </h3>
              </div>
              
              <div className="grid gap-2 pt-1">
                {QUESTIONS[currentStep].options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOptionSelect(option)}
                    className="w-full text-left px-4 py-3.5 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-[#d4af37]/40 hover:bg-white transition-all font-semibold text-gray-700 text-xs shadow-sm flex justify-between items-center group active:bg-[#d4af37]/5"
                  >
                    <span>{option}</span>
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-200 group-hover:border-[#d4af37] transition-colors shrink-0 ml-2"></div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Rodapé do Quiz */}
        <div className="px-5 py-2.5 flex justify-center bg-gray-50/30 border-t border-gray-100">
          <p className="text-[8px] text-gray-300 font-bold uppercase tracking-widest text-center">
            Análise sigilosa e exclusiva para {EXPERT_NAME}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Quiz;
