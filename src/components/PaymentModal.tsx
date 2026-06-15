import React, { useState, useEffect } from 'react';
import { Course } from '../data';
import { X, Copy, Check, ShieldAlert, Clock, ArrowRight, Smartphone, Banknote, HelpCircle } from 'lucide-react';

interface PaymentModalProps {
  course: Course;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ course, onClose }) => {
  const [copied, setCopied] = useState(false);
  const pixKey = "vitor.veloster18@gmail.com";
  const whatsappNumber = "5511987654321"; // Format for API URL (no parentheses or spaces)
  const displayWhatsapp = "(11) 98765-4321";

  useEffect(() => {
    (window as any).__school_payment_course_title = course.title;
    return () => {
      (window as any).__school_payment_course_title = null;
    };
  }, [course.title]);

  const handleCopyKey = () => {
    try {
      navigator.clipboard.writeText(pixKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const encodedMessage = encodeURIComponent(
    `Olá! Acabei de fazer o Pix de R$ 14,90 para o curso ${course.title}.\nSegue o comprovante:`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      {/* Container to handle vertical centering/scroll on smaller devices */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col border border-slate-100">
        
        {/* Banner Header - custom colored based on course color */}
        <div 
          className="p-5 sm:p-7 text-white relative shrink-0" 
          style={{ 
            background: `linear-gradient(135deg, ${course.color} 0%, ${course.color}ef 100%)` 
          }}
        >
          {/* Close button in top-right */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/15 text-white hover:bg-black/25 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-white/55 cursor-pointer z-10"
            aria-label="Fechar"
            id="btn_payment_modal_close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div className="flex items-center gap-3 pr-8">
            <span className="text-3xl bg-white/20 p-2 rounded-2xl backdrop-blur-xs shrink-0">{course.icon}</span>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest bg-white/25 px-2.5 py-0.5 rounded-full text-white/95">
                Portal de Vendas
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-display mt-1 leading-tight text-white drop-shadow-xs">
                Libere seu acesso agora
              </h2>
            </div>
          </div>
        </div>

        {/* Scrollable content area */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans leading-relaxed text-slate-700">
          
          {/* Subtitle & Value presentation */}
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Curso selecionado</p>
              <h3 className="text-lg font-extrabold text-slate-800 leading-tight mt-0.5">{course.title}</h3>
            </div>
            <div className="shrink-0 bg-white border border-slate-200/80 rounded-xl px-4 py-2 text-center shadow-2xs">
              <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">Valor Promocional</span>
              <span className="text-xl font-black text-slate-900 font-display">R$ 14,90</span>
            </div>
          </div>

          {/* Core Instruction letter */}
          <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed text-left">
            Para liberar seu acesso, faça um Pix de <span className="font-bold text-slate-900">R$ 14,90</span> para a chave abaixo e envie o comprovante no WhatsApp.
          </p>

          {/* Pix Key box structure with copy button */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block text-left">Chave Pix (E-mail):</span>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 bg-slate-100 hover:bg-slate-200/80 font-mono text-sm sm:text-base font-bold text-slate-800 px-4 py-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 overflow-x-auto select-all">
                <span>{pixKey}</span>
              </div>
              <button
                onClick={handleCopyKey}
                className={`px-6 py-3.5 rounded-xl font-bold font-sans text-sm tracking-wide transition-all active:scale-98 cursor-pointer shrink-0 flex items-center justify-center gap-2 ${
                  copied 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                }`}
                style={{ 
                  backgroundColor: copied ? undefined : course.color 
                }}
                id="btn_payment_copy_key"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Copiar chave</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Passo a Passo */}
          <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-100 text-left">
            <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-200/60 pb-2">
              <HelpCircle className="w-4 h-4 text-slate-500" /> Passo a Passo Ilustrado:
            </h4>
            <ol className="space-y-4 text-sm sm:text-base font-semibold text-slate-700">
              <li className="flex items-start gap-3">
                <span className="bg-white shadow-xs border border-slate-200 text-slate-900 font-black rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">1️⃣</span>
                <span>Copie a chave Pix acima</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-white shadow-xs border border-slate-200 text-slate-900 font-black rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">2️⃣</span>
                <span>Abra o app do seu banco no celular</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-white shadow-xs border border-slate-200 text-slate-900 font-black rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">3️⃣</span>
                <span>Vá em <span className="font-black text-slate-900">Pix</span> → <span className="font-black text-slate-900">Pagar</span> → <span className="font-black text-slate-900">Pix copia e cola</span> (ou selecione pagar por chave E-mail)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-white shadow-xs border border-slate-200 text-slate-900 font-black rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">4️⃣</span>
                <span>Cole a chave e confirme o valor de <span className="font-black text-slate-900">R$ 14,90</span></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-white shadow-xs border border-slate-200 text-slate-900 font-black rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">5️⃣</span>
                <span>Volte aqui e toque no botão verde abaixo</span>
              </li>
            </ol>
          </div>

          {/* Botão de Enviar Comprovante */}
          <div className="space-y-2">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black hover:shadow-lg text-base sm:text-lg py-4 px-6 rounded-2xl transition-all shadow-md active:scale-99 cursor-pointer flex items-center justify-center gap-3 group text-center decoration-transparent"
              id="btn_payment_submit_whatsapp"
            >
              <span>✅ Já fiz o Pix — Enviar comprovante</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-[11px] text-slate-400 text-center uppercase tracking-wide">
              Suporte via WhatsApp: <strong className="text-slate-600 font-bold">{displayWhatsapp}</strong>
            </p>
          </div>

          {/* Footer credentials / badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-center sm:text-left text-xs sm:text-sm font-semibold">
            <div className="flex items-center sm:items-start justify-center sm:justify-start gap-2 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
              <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-left leading-normal">
                <span className="text-slate-800 font-bold block">15 Minutos</span>
                <span className="text-[10px] text-slate-400 font-medium">Acesso liberado rápido</span>
              </div>
            </div>
            
            <div className="flex items-center sm:items-start justify-center sm:justify-start gap-2 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
              <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-left leading-normal">
                <span className="text-slate-800 font-bold block">100% Seguro</span>
                <span className="text-[10px] text-slate-400 font-medium">Pagamento via Pix</span>
              </div>
            </div>
            
            <div className="flex items-center sm:items-start justify-center sm:justify-start gap-2 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
              <span className="text-xl shrink-0 mt-0.5">↩️</span>
              <div className="text-left leading-normal">
                <span className="text-slate-800 font-bold block">7 Dias</span>
                <span className="text-[10px] text-slate-400 font-medium">Garantia incondicional</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
