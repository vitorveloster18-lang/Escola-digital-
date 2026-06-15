import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, X } from 'lucide-react';

interface OnboardingProps {
  onComplete: (goToCourseOne: boolean) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: '🎓',
      title: 'Bem-vindo à Escola Digital!',
      text: 'A escola criada para quem quer aprender tecnologia no seu tempo, do seu jeito, sem complicação.',
      buttonText: 'Próximo',
      color: '#DC2626', // Red identity color
    },
    {
      icon: '📚',
      title: '10 cursos completos',
      text: 'Do básico ao avançado. Segurança digital, bancos, WhatsApp, redes sociais e muito mais. Cada curso por apenas R$ 14,90.',
      buttonText: 'Próximo',
      color: '#EA580C', // Orange
    },
    {
      icon: '🔐',
      title: 'Comece agora gratuitamente',
      text: 'O Curso 1 — Segurança Digital está liberado para você explorar. Aprenda como se proteger dos golpes mais perigosos do Brasil.',
      buttonText: 'Começar o Curso 1 grátis',
      color: '#059669', // Emerald
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      handleFinish(true); // Default to go to Course 1 on completing the last slide
    }
  };

  const handleFinish = (goToCourseOne: boolean) => {
    try {
      localStorage.setItem('onboarding_seen', 'true');
    } catch (e) {
      console.warn("Could not save onboarding state to localStorage", e);
    }
    onComplete(goToCourseOne);
  };

  const currentData = slides[currentSlide];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4 sm:p-6 overflow-hidden">
      {/* Onboarding Container layout */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-between p-6 sm:p-10 border border-slate-100 min-h-[460px] sm:min-h-[500px]">
        
        {/* Upper persistent section with Jump / Pular Button */}
        <div className="flex justify-between items-center w-full shrink-0 mb-4">
          {/* Progress Indicator dots */}
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx ? 'w-8' : 'w-2.5'
                }`}
                style={{ 
                  backgroundColor: currentSlide === idx ? currentData.color : '#e2e8f0' 
                }}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Skip buttons */}
          <button
            onClick={() => handleFinish(false)}
            className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-0.5 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-slate-50"
            id="btn_onboarding_skip"
          >
            Pular <X className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* Content slide area with transitions */}
        <div className="flex-1 flex flex-col items-center justify-center my-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
            >
              {/* Massive elegant visual icon context */}
              <div 
                className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl mb-6 shadow-sm select-none transition-transform hover:scale-105 duration-300"
                style={{ 
                  backgroundColor: `${currentData.color}15`,
                  border: `2px solid ${currentData.color}25`
                }}
              >
                {currentData.icon}
              </div>

              {/* Title size 40+ friendly */}
              <h1 className="text-2xl sm:text-3xl font-black font-display text-slate-900 leading-tight tracking-tight mb-4 max-w-md">
                {currentData.title}
              </h1>

              {/* Text size 40+ friendly (1.25rem line space, 1rem text) */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans font-medium max-w-sm sm:max-w-md">
                {currentData.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Button Section in bottom area */}
        <div className="w-full pt-4 shrink-0">
          <button
            onClick={handleNext}
            className="w-full text-white font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer group"
            style={{ 
              backgroundColor: currentData.color 
            }}
            id="btn_onboarding_next"
          >
            <span>{currentData.buttonText}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
