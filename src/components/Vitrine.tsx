import React from 'react';
import { ALL_COURSES, Course } from '../data';
import { Lock, ChevronRight } from 'lucide-react';

interface VitrineProps {
  onSelectCourse: (course: Course) => void;
  completedCourses: Record<number, boolean>;
  completedModules: Record<string, boolean>;
  purchasedCourseIds: number[];
}

export const Vitrine: React.FC<VitrineProps> = ({ 
  onSelectCourse, 
  completedCourses, 
  completedModules, 
  purchasedCourseIds 
}) => {
  // Calculations for Mudança 15
  const coursesCompleted = Object.keys(completedCourses).filter(id => completedCourses[Number(id)]).length;
  const modulesCompleted = Object.keys(completedModules).filter(key => completedModules[key]).length;
  
  const totalModules = ALL_COURSES
    .filter(c => purchasedCourseIds.includes(c.id))
    .reduce((acc, c) => acc + (c.modules?.length || 0), 0);

  const studyHours = modulesCompleted * 1.5;

  const progressPercent = totalModules > 0
    ? Math.min(100, Math.round((modulesCompleted / totalModules) * 100))
    : 0;

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span>🎓</span> Escola Digital
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">Conheça nossa grade completa de cursos de segurança e proteção digital.</p>
        </div>
      </div>

      {/* MUDANÇA 15 — INDICADOR DE PROGRESSO DO CURSO NA HOME */}
      {purchasedCourseIds.length > 0 && (
        <div className="mb-8 p-6 bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl shadow-xl relative overflow-hidden text-left">
          {/* Subtle glowing sphere background accent */}
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">📊</span>
              <h2 className="text-base font-black font-display uppercase tracking-wider text-emerald-400">
                Sua Jornada na Escola Digital
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-b border-white/[0.08] py-4 mb-4 text-sm font-sans">
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Cursos concluídos</span>
                <span className="text-lg font-black text-white mt-1">
                  {coursesCompleted} <span className="text-slate-500 font-bold text-xs">de 10</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Módulos concluídos</span>
                <span className="text-lg font-black text-white mt-1">
                  {modulesCompleted} <span className="text-slate-500 font-bold text-xs">de {totalModules}</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Tempo total de estudo</span>
                <span className="text-lg font-black text-white mt-1">
                  ~{studyHours.toFixed(1).replace('.0', '')} {studyHours === 1 ? 'hora' : 'horas'}
                </span>
              </div>
            </div>

            {/* Progress bar and numeric label */}
            <div className="w-full">
              <div className="flex justify-between items-center text-xs font-black text-slate-300 mb-2 font-mono">
                <span>CONGRESSO DE APRENDIZADO</span>
                <span className="text-emerald-400">{progressPercent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-white/[0.03]">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-700 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ALL_COURSES.map((course) => {
          const isUnlocked = course.id === 1;
          const statusText = isUnlocked ? 'Disponível' : 'Em breve';
          const modulesCount = course.modules.length || 6;
          
          return (
            <div 
              key={course.id} 
              className={`border rounded-2xl p-4 flex items-start gap-4 cursor-pointer hover:shadow-md transition-all relative overflow-hidden group ${
                isUnlocked 
                  ? 'border-primary/20 bg-white hover:border-primary/40' 
                  : 'border-slate-100 bg-slate-50/60 opacity-85 hover:opacity-100'
              }`}
              onClick={() => onSelectCourse(course)}
            >
              {/* Unlock glow indicator for Course 1 */}
              {isUnlocked && (
                <div className="absolute top-0 right-0 bg-red-600/10 text-primary text-[9px] font-black tracking-widest px-3 py-1 rounded-bl-xl uppercase">
                  Teste Gratuito
                </div>
              )}

              <div className="text-4xl p-3 rounded-xl shrink-0 transition-transform group-hover:scale-105" style={{ backgroundColor: `${course.color}20` }}>
                {course.icon}
              </div>
              
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`font-bold text-sm leading-tight ${isUnlocked ? 'text-slate-900 font-display' : 'text-slate-700'}`}>
                    {course.title}
                  </h3>
                </div>
                
                <p className="text-[11px] text-on-surface-variant mb-3 leading-snug line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-gray-500 font-bold shrink-0">
                    {modulesCount} módulos • {isUnlocked ? 'Grátis' : 'R$ 14,90'}
                  </span>
                  
                  <span className={`text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                    isUnlocked 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {statusText}
                  </span>
                </div>
              </div>
              
              <div className="absolute right-4 bottom-4 transition-transform group-hover:translate-x-0.5">
                {isUnlocked ? (
                  <ChevronRight className="w-5 h-5 text-primary" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 🎓 Trilha Recomendada Section */}
      <div className="mt-12 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 text-left relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-red-650/5 blur-2xl pointer-events-none" />
        
        <div className="mb-8 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <h2 className="text-xl font-bold text-slate-900 font-display">
              Trilha Recomendada
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-2 max-w-xl leading-relaxed">
            Recomendamos seguir essa ordem, mas você é livre para escolher o curso que mais precisa agora!
          </p>
        </div>

        {/* Visual Timeline / Roadmap Path */}
        <div className="relative">
          {/* Main vertical stem line of timeline */}
          <div className="absolute left-[26px] top-4 bottom-4 w-1 bg-slate-100 rounded-full hidden md:block" />
          
          <div className="space-y-6 relative md:pl-12">
            {[
              { id: 1, title: 'Segurança Digital', emoji: '🔐', color: '#DC2626', courseId: 1, desc: 'Proteção essencial contra golpes digitais, clonagens e fraudes financeiras.' },
              { id: 3, title: 'Apps de Mensagens', emoji: '💬', color: '#25D366', courseId: 3, desc: 'Domine privacidade, recursos e truques no WhatsApp e Telegram.' },
              { id: 2, title: 'Apps de Bancos', emoji: '🏦', color: '#059669', courseId: 2, desc: 'Aprenda a cadastrar limites de Pix, fazer pagamentos e proteger seus saldos.' },
              { id: 5, title: 'E-mail', emoji: '📧', color: '#EA4335', courseId: 5, desc: 'Criação estruturada, senhas fortes e o fim do Spam indesejado.' },
              { id: 4, title: 'Redes Sociais', emoji: '📱', color: '#1877F2', courseId: 4, desc: 'Facebook, Instagram e TikTok configurados para resguardar sua família.' },
              { id: 6, title: 'Configurações do seu Celular', emoji: '🤖/🍎', color: '#3DDC84', courseId: 6, desc: 'Segredos do Android e iOS para otimizar bateria, espaço e segurança.' },
              { id: 8, title: 'Computador', emoji: '💻', color: '#0078D4', courseId: 8, desc: 'Navegação Web descomplicada, Windows do zero e noções básicas.' },
              { id: 9, title: 'Inteligência Artificial', emoji: '🧠', color: '#7C3AED', courseId: 9, desc: 'Abra as portas do futuro utilizando ChatGPT e Gemini para facilitar sua vida.' },
              { id: 10, title: 'Ganhar Dinheiro Online', emoji: '💰', color: '#F59E0B', courseId: 10, desc: 'Canva, CapCut e métodos de renda extra baseados em esforço real.' }
            ].map((step, idx) => {
              const isCurrent = step.id === 1;
              const targetCourse = ALL_COURSES.find(c => c.id === step.courseId);
              
              return (
                <div 
                  key={step.id}
                  onClick={() => {
                    if (targetCourse) {
                      onSelectCourse(targetCourse);
                    }
                  }}
                  className={`group relative flex flex-col md:flex-row md:items-center gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${
                    isCurrent 
                      ? 'bg-red-50/40 border-red-200/80 shadow-md ring-1 ring-red-500/10' 
                      : 'bg-slate-50/45 border-slate-100 hover:bg-white hover:border-slate-200 hover:shadow-md'
                  }`}
                >
                  {/* Step Connector Left Dot (visible only on MD screens and above) */}
                  <div className="absolute left-[-46px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center z-10 w-6 h-6">
                    <div 
                      className={`w-6 h-6 rounded-full border-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
                        isCurrent 
                          ? 'bg-red-500 border-red-200 animate-pulse' 
                          : 'bg-white border-slate-200'
                      }`}
                      style={{ 
                        borderColor: isCurrent ? '#fecaca' : '#f1f5f9',
                        backgroundColor: isCurrent ? '#dc2626' : '#ffffff'
                      }}
                    >
                      {isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>

                  {/* Icon section */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-all shadow-xs"
                    style={{ backgroundColor: `${step.color}15`, border: `1px solid ${step.color}25` }}
                  >
                    {step.emoji}
                  </div>

                  {/* Content section */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                        Passo {idx + 1}
                      </span>
                      {isCurrent && (
                        <span className="text-[9.5px] font-black tracking-widest uppercase bg-rose-600 text-white px-2 py-0.5 rounded-full">
                          Você está aqui!
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-sm text-slate-800 mt-1.5 leading-tight flex items-center gap-1 font-display">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {step.desc}
                    </p>
                  </div>

                  {/* Navigation prompt/arrow */}
                  <div className="flex items-center gap-2 mt-2 md:mt-0 self-end md:self-auto shrink-0 bg-white/60 md:bg-transparent px-3 py-1.5 md:p-0 rounded-lg">
                    <span className="text-[10px] md:text-xs font-bold text-slate-400 group-hover:text-primary transition-colors">
                      {isCurrent ? 'Estudar Agora' : 'Ver Prévia'}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 group-hover:text-primary transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
