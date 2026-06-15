import React, { useState, useEffect } from 'react';

interface WhatsAppButtonProps {
  isPracticeMode?: boolean;
  activeCourse?: any;
  activeModuleId?: number | null;
}

export function limparNumeroWhatsApp(numero: string): string {
  if (!numero) return '';
  return numero
    .replace(/\D/g, '')        // remove tudo que não é número
    .replace(/^0/, '')         // remove zero inicial
    .trim();
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  isPracticeMode = false,
  activeCourse = null,
  activeModuleId = null,
}) => {
  const [showButtonAfterDelay, setShowButtonAfterDelay] = useState(false);
  const [tecladoAberto, setTecladoAberto] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(false);
  const [isInPayment, setIsInPayment] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Retrieve VITE_WHATSAPP_SUPORTE env var safely
  const supportNumberRaw = (import.meta as any).env.VITE_WHATSAPP_SUPORTE || '';
  const supportNumberClean = limparNumeroWhatsApp(supportNumberRaw);

  // Validation
  const hasEnvVar = !!supportNumberRaw;
  const isNumberValid = supportNumberClean.length >= 10;

  useEffect(() => {
    if (!hasEnvVar) {
      console.warn("WhatsApp: configure VITE_WHATSAPP_SUPORTE no .env");
    } else if (!isNumberValid) {
      console.warn("WhatsApp: número inválido");
    }
  }, [hasEnvVar, isNumberValid]);

  // Soft keyboard detection
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    
    const handler = () => {
      const alturaReal = viewport.height;
      const alturaTotal = window.innerHeight;
      // If viewport is less than 75% of window height, keyboard is probably open
      setTecladoAberto(alturaReal < alturaTotal * 0.75);
    };
    
    viewport.addEventListener('resize', handler);
    // Initial check
    handler();
    return () => viewport.removeEventListener('resize', handler);
  }, []);

  // Soft entrance animation (3 seconds delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButtonAfterDelay(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Periodic check for payment state
  useEffect(() => {
    const checkPayment = () => {
      const isPaymentActive = 
        !!(window as any).__school_payment_course_title || 
        !!document.getElementById('btn_payment_modal_close') ||
        !!document.getElementById('payment_modal_overlay');
      setIsInPayment(isPaymentActive);
    };

    const interval = setInterval(checkPayment, 500);
    checkPayment();
    return () => clearInterval(interval);
  }, []);

  // Pulse animation once per session, 8 seconds after loading the button
  useEffect(() => {
    if (!showButtonAfterDelay) return;

    // Check sessionStorage
    const alreadyPulsed = sessionStorage.getItem('whatsapp_pulsed') === 'true';
    if (alreadyPulsed) return;

    const pulseTimer = setTimeout(() => {
      setShouldPulse(true);
      sessionStorage.setItem('whatsapp_pulsed', 'true');

      // Turn off pulsed state after animation completes (0.6s)
      const stopPulseTimer = setTimeout(() => {
        setShouldPulse(false);
      }, 600);
      return () => clearTimeout(stopPulseTimer);
    }, 8000);

    return () => clearTimeout(pulseTimer);
  }, [showButtonAfterDelay]);

  if (!hasEnvVar || !isNumberValid) {
    return null;
  }

  // Hide conditions:
  // 1. Practice mode active
  // 2. Keyboard open
  // 3. Payment screen open
  // 4. Before initial 3-second delay
  const isHidden = !showButtonAfterDelay || isPracticeMode || tecladoAberto || isInPayment;

  // Custom messages based on context
  const getWhatsAppURL = () => {
    const mensagens = {
      home: "Olá! Tenho uma dúvida sobre a Escola Digital.",
      modulo: (nomeCurso: string, nomeModulo: string) =>
        `Olá! Tenho uma dúvida sobre o módulo "${nomeModulo}" do ${nomeCurso}.`,
      pagamento: (nomeCurso: string) =>
        `Olá! Preciso de ajuda com o pagamento do ${nomeCurso}.`,
      curso: (nomeCurso: string) =>
        `Olá! Tenho uma dúvida sobre o ${nomeCurso}.`,
      padrao: "Olá! Preciso de ajuda com a Escola Digital."
    };

    let messageText = mensagens.padrao;

    if (isInPayment) {
      const courseName = (window as any).__school_payment_course_title || (activeCourse && activeCourse.title) || "Curso";
      messageText = mensagens.pagamento(courseName);
    } else if (activeCourse && activeModuleId !== null) {
      const moduleObj = activeCourse.modules && activeCourse.modules.find((m: any) => m.id === activeModuleId);
      if (moduleObj) {
        messageText = mensagens.modulo(activeCourse.title, moduleObj.title);
      } else {
        messageText = mensagens.curso(activeCourse.title);
      }
    } else if (activeCourse) {
      messageText = mensagens.curso(activeCourse.title);
    } else {
      // Home screen or default
      messageText = mensagens.home;
    }

    const encodedMessage = encodeURIComponent(messageText);
    return `https://wa.me/${supportNumberClean}?text=${encodedMessage}`;
  };

  const handleButtonClick = () => {
    const url = getWhatsAppURL();
    window.open(url, '_blank');
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-[1000] flex items-center gap-3 transition-all duration-400 ease-out`}
      style={{
        transform: isHidden ? 'translateY(20px)' : 'translateY(0px)',
        opacity: isHidden ? 0 : 1,
        visibility: isHidden ? 'hidden' : 'visible',
        pointerEvents: isHidden ? 'none' : 'auto',
      }}
    >
      {/* Tooltip on hover (desktop) */}
      <div
        className={`bg-slate-900 text-white text-xs font-bold font-sans py-1.5 px-3 rounded-lg shadow-md transition-all duration-200 whitespace-nowrap hidden sm:block ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        Falar no WhatsApp
      </div>

      {/* Button with WhatsApp Specific Animation */}
      <button
        onClick={handleButtonClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`w-14 h-14 bg-[#25D366] text-white hover:bg-[#1da851] rounded-full shadow-lg flex items-center justify-center cursor-pointer transition-all duration-300 transform select-none ${
          shouldPulse ? 'animate-[whatsappPulse_0.6s_ease-out]' : 'hover:scale-110 active:scale-95'
        }`}
        style={{
          width: isHovered ? '60px' : '56px',
          height: isHovered ? '60px' : '56px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
        }}
        title="Falar no WhatsApp"
        id="whatsapp_support_floating_btn_new"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>

      {/* Style element for custom animation */}
      <style>{`
        @keyframes whatsappPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
