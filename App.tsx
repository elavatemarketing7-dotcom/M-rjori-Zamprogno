
import React, { useState, useEffect } from 'react';
import ChoiceScreen from './components/ChoiceScreen';
import Quiz from './components/Quiz';
import Result from './components/Result';
import LandingPage from './components/LandingPage';
import AnalyzingScreen from './components/AnalyzingScreen';
import { AppState, QuizResponse } from './types';
import { EXPERT_NAME, WHATSAPP_URL } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>('CHOICE');
  const [quizResponses, setQuizResponses] = useState<QuizResponse[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleStartQuiz = () => setView('QUIZ');
  const handleGoToSite = () => setView('LANDING');
  
  const handleQuizComplete = (responses: QuizResponse[]) => {
    setQuizResponses(responses);
    setView('ANALYZING');
    
    // Simula o tempo de processamento da análise
    setTimeout(() => {
      setView('RESULT');
    }, 3200);
  };

  const handleFinalAction = (action: 'SEND_ASSESSMENT' | 'CONTINUE_SITE' | 'CHAT_DIRECT') => {
    if (action === 'SEND_ASSESSMENT') {
      const message = `Olá Dra. Márjori! Acabei de fazer a avaliação no site e sou sua "Paciente Ideal". Meus resultados: ${quizResponses.map(r => `\n- ${r.question}: ${r.answer}`).join('')}`;
      const encodedMessage = encodeURIComponent(message);
      window.open(`${WHATSAPP_URL}&text=${encodedMessage}`, '_blank');
      setView('LANDING');
    } else if (action === 'CHAT_DIRECT') {
      const message = `Olá Dra. Márjori! Vi seu perfil e gostaria de conversar sobre Harmonização Facial.`;
      const encodedMessage = encodeURIComponent(message);
      window.open(`${WHATSAPP_URL}&text=${encodedMessage}`, '_blank');
      setView('LANDING');
    } else {
      setView('LANDING');
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {view === 'CHOICE' && (
        <ChoiceScreen onStartQuiz={handleStartQuiz} onGoToSite={handleGoToSite} />
      )}
      
      {view === 'QUIZ' && (
        <div className="relative min-h-screen overflow-hidden">
          <div className="opacity-10 pointer-events-none fixed inset-0">
            <LandingPage isPreview={true} />
          </div>
          <Quiz 
            onComplete={handleQuizComplete} 
            onExit={handleGoToSite} 
          />
        </div>
      )}

      {view === 'ANALYZING' && (
        <AnalyzingScreen />
      )}

      {view === 'RESULT' && (
        <Result onAction={handleFinalAction} expertName={EXPERT_NAME} />
      )}

      {view === 'LANDING' && (
        <LandingPage />
      )}
    </div>
  );
};

export default App;
