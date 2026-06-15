import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { SecurityScoreItem } from '../types';

interface ModuleChecklistProps {
  moduleTitle: string;
  items: SecurityScoreItem[];
  onToggle: (id: string) => void;
}

export const ModuleChecklist: React.FC<ModuleChecklistProps> = ({ moduleTitle, items, onToggle }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const completedCount = items.filter(i => i.completed).length;
  const totalCount = items.length;
  const isAllCompleted = totalCount > 0 && completedCount === totalCount;

  useEffect(() => {
    if (isAllCompleted && !showConfetti) {
      setShowConfetti(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']
      });
    } else if (!isAllCompleted) {
      setShowConfetti(false);
    }
  }, [isAllCompleted, showConfetti]);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-12 bg-slate-50 rounded-2xl p-6 border border-slate-200">
      <div className="print:hidden">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">📋</span>
          <h3 className="text-xl font-black font-display text-slate-900 uppercase">Checklist do Módulo</h3>
        </div>
        <p className="text-sm text-slate-600 mb-6 font-medium">Marque os passos à medida que os conclui. Todo progresso é salvo no seu dispositivo.</p>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
            <span>Progresso</span>
            <span className={isAllCompleted ? 'text-emerald-600' : ''}>{completedCount} de {totalCount} itens concluídos</span>
          </div>
          <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-700 ease-out ${isAllCompleted ? 'bg-emerald-500' : 'bg-blue-500'}`}
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>

        {isAllCompleted && (
          <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 p-4 rounded-xl mb-6 flex items-center justify-center gap-2 font-bold animate-fade-in shadow-sm">
            <span className="text-xl">🎉</span> Checklist concluído! Parabéns!
          </div>
        )}

        <div className="flex flex-col gap-3">
          {items.map(item => (
            <div 
              key={item.id} 
              className={`group flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                item.completed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-sm'
              }`}
              onClick={() => onToggle(item.id)}
            >
              <div className="shrink-0 mt-0.5">
                <div className={`w-11 h-11 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                  item.completed 
                    ? 'bg-emerald-500 border-emerald-500 shadow-inner' 
                    : 'bg-white border-slate-300 group-hover:border-blue-400'
                }`}>
                  <svg className={`w-6 h-6 text-white transition-transform duration-300 ${item.completed ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className={`text-base font-bold font-display leading-tight mb-1 select-none transition-colors ${
                  item.completed ? 'text-slate-500 line-through' : 'text-slate-900'
                }`}>
                  {item.title}
                </h4>
                <p className={`text-sm select-none transition-colors ${
                  item.completed ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Print Version */}
      <div className="hidden print:block text-black bg-white">
        <h1 className="text-2xl font-bold border-b border-black pb-2 mb-6">
          Checklist — {moduleTitle}
        </h1>
        <div className="flex flex-col gap-8">
          {items.map((item, idx) => (
            <div key={item.id} className="flex items-start gap-4 break-inside-avoid">
              <div className="w-8 h-8 shrink-0 border-2 border-black flex items-center justify-center text-[22px] mt-1">
                  {/* Empty square */}
              </div>
              <div className="flex-1 border-b border-gray-300 pb-4">
                <h4 className="text-lg font-bold mb-1">{idx + 1}. {item.title}</h4>
                <p className="text-sm text-gray-700 italic">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center text-sm font-bold italic text-gray-500">
          Escola Digital
        </div>
      </div>
    </div>
  );
};
