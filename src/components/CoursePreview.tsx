import React, { useState } from 'react';
import { Course } from '../data';
import { ChevronLeft, Lock, Check, Bell, AlertTriangle } from 'lucide-react';
import { PaymentModal } from './PaymentModal';

interface CoursePreviewProps {
  course: Course;
  onBack: () => void;
}

export const CoursePreview: React.FC<CoursePreviewProps> = ({ course, onBack }) => {
  const [showPayment, setShowPayment] = useState<boolean>(false);
  const [isNotified, setIsNotified] = useState<boolean>(() => {
    try {
      return localStorage.getItem(`notify_course_${course.id}`) === 'true';
    } catch {
      return false;
    }
  });
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNotifyMe = () => {
    const nextState = !isNotified;
    setIsNotified(nextState);
    try {
      localStorage.setItem(`notify_course_${course.id}`, String(nextState));
    } catch (e) {
      console.warn("Storage write error", e);
    }
    
    if (nextState) {
      setToastMessage(`Interesse registrado! Você será notificado no lançamento de "${course.title}" por apenas R$ 14,90! 🔔`);
    } else {
      setToastMessage(`Notificação cancelada.`);
    }

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <div className="p-4 sm:p-6 text-left relative max-w-3xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-white font-sans text-xs font-bold px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center gap-3 animate-bounce border-amber-500/40 max-w-[90%] sm:max-w-md">
          <Bell className="w-5 h-5 text-amber-500 animate-pulse shrink-0" />
          <span className="leading-tight text-slate-100">{toastMessage}</span>
        </div>
      )}

      {/* Voltar button */}
      <button 
        onClick={onBack} 
        className="mb-6 flex items-center text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer group"
      >
        <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-0.5 transition-transform" /> Voltar para Escola
      </button>

      {/* 1. HEADER colorido com a cor do curso */}
      <div 
        className="rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg mb-8"
        style={{ 
          background: `linear-gradient(135deg, ${course.color} 0%, ${course.color}dd 100%)` 
        }}
      >
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl sm:text-3xl bg-white/20 p-2 rounded-2xl backdrop-blur-sm shadow-sm">{course.icon}</span>
            <span className="text-[11px] sm:text-xs font-extrabold tracking-widest uppercase bg-white/25 px-3 py-1 rounded-full backdrop-blur-xs">
              Curso {course.id}
            </span>
          </div>
          <h1 className="text-xl sm:text-3xl font-black font-display tracking-tight leading-tight mt-1 mb-4">
            {course.title}
          </h1>
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs bg-white text-slate-900 font-extrabold px-3 py-1.5 rounded-xl shadow-xs">
              Adquira já por apenas R$ 14,90
            </span>
            <span className="text-xs bg-black/20 text-white font-bold px-3 py-1.5 rounded-xl backdrop-blur-xs border border-white/10 flex items-center gap-1">
              <Lock className="w-3 h-3" /> Conteúdo Fechado
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* 2. SEÇÃO "Sobre este curso" */}
          <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-lg">📢</span> Sobre este curso
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans font-normal">
              {course.description}
            </p>
          </section>

          {/* 3. SEÇÃO "O que você vai aprender" */}
          {course.learnPoints && course.learnPoints.length > 0 && (
            <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
              <h3 className="text-base font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
                <span className="text-lg">💡</span> O que você vai aprender
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.learnPoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-500 text-sm mt-0.5 shrink-0 bg-emerald-50 p-1 rounded-full">✅</span>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. SEÇÃO "Módulos incluídos" */}
          <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
              <span className="text-lg">📖</span> Módulos incluídos
            </h3>
            
            <div className="space-y-3">
              {course.modules.map((module, idx) => {
                const totalModules = course.modules.length;
                const isBonus = module.isBonus || idx >= totalModules - 2; // Last 2 are bonus
                
                return (
                  <div 
                    key={module.id} 
                    className="p-4 border border-slate-50 rounded-xl bg-slate-50/40 relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3 opacity-90 transition-all hover:opacity-100"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-slate-200/60 text-slate-600 flex items-center justify-center font-bold text-xs shrink-0 font-mono mt-0.5">
                        {module.id}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-700 leading-tight">
                            {module.title}
                          </h4>
                          {isBonus && (
                            <span className="text-[9px] bg-amber-500/10 text-amber-700 border border-amber-500/20 px-2 py-0.5 rounded-full font-black uppercase tracking-wider shrink-0 flex items-center gap-0.5">
                              🎁 BÔNUS
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                          {module.description || 'Aulas práticas guiadas de forma intuitiva, focada na segurança do aluno.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 bg-slate-100 px-3 py-1 rounded-lg text-slate-400 self-start sm:self-center">
                      <Lock className="w-3 h-3 shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Bloqueado</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-6">
          {/* 5. SEÇÃO "Para quem é este curso" */}
          {course.targetAudience && course.targetAudience.length > 0 && (
            <section className="bg-slate-50 border border-slate-100 rounded-2xl p-5 shadow-xs">
              <h3 className="text-sm font-bold font-display text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                <span>🎯</span> Para quem é:
              </h3>
              <div className="space-y-4">
                {course.targetAudience.map((desc, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <span className="text-primary text-base shrink-0 mt-0.5">👤</span>
                    <p className="text-[11px] sm:text-xs text-slate-600 font-sans leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pricing & Lock Sidebar widget */}
          <section className="bg-white border-2 border-slate-100 rounded-3xl p-5 sm:p-6 shadow-md text-center flex flex-col gap-4">
            <div>
              <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">Investimento Único</span>
              <div className="flex items-baseline justify-center gap-1 mt-1">
                <span className="text-sm text-slate-500 font-bold font-sans">R$</span>
                <span className="text-3xl font-black text-slate-900 font-display">14,90</span>
                <span className="text-xs text-slate-400 font-bold font-sans">/à vista</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 font-semibold">Liberar acesso vitalício imediato.</p>
            </div>

            {/* 6. BOTÃO DE AÇÃO */}
            <button 
              onClick={() => setShowPayment(true)}
              className="w-full py-4 px-6 rounded-2xl font-black text-sm sm:text-base tracking-wide transition-all shadow-md active:scale-98 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2"
              id="btn_course_action_buy"
            >
              <span>🛒 Adquirir este Curso por R$ 14,90</span>
            </button>
          </section>

          {/* Special warning if Course 10 */}
          {course.specialNotice && (
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-800 rounded-2xl p-4 flex gap-2.5 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
              <div className="text-[11px] leading-relaxed">
                <span className="font-extrabold uppercase">Aviso Importante:</span> {course.specialNotice}
              </div>
            </div>
          )}
        </div>
      </div>

      {showPayment && (
        <PaymentModal course={course} onClose={() => setShowPayment(false)} />
      )}
    </div>
  );
};
