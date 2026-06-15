import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import html2canvas from 'html2canvas';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  userName: string;
  moduleCount: number;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ 
  isOpen, 
  onClose, 
  courseTitle, 
  userName,
  moduleCount
}) => {
  const [showCertificate, setShowCertificate] = React.useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isCapturing, setIsCapturing] = React.useState(false);

  // Today's date formatted
  const today = new Intl.DateTimeFormat('pt-BR').format(new Date());

  const handleShare = async () => {
    if (!certificateRef.current) return;
    try {
      setIsCapturing(true);
      // Let React render without buttons if needed, but here we just capture the ref content which doesn't have buttons inside it.
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#ffffff'
      });
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      setIsCapturing(false);

      if (blob && navigator.share) {
        const file = new File([blob], 'certificado.png', { type: 'image/png' });
        await navigator.share({
          title: 'Meu Certificado da Escola Digital',
          text: `Concluí o curso ${courseTitle}!`,
          files: [file]
        });
      } else {
        alert('Seu dispositivo não suporta o compartilhamento direto de imagens. Você pode imprimir o certificado ou tirar um print da tela!');
      }
    } catch (err) {
      setIsCapturing(false);
      console.warn('Share failed', err);
      // Fallback
    }
  };

  const handlePrint = () => {
    // Basic approach: open print dialog. The print CSS can hide everything except the certificate.
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
        {!showCertificate ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100 dark:border-slate-700 text-center relative mt-8"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-full">
              <X className="w-5 h-5"/>
            </button>
            <div className="text-6xl mb-4 animate-bounce mt-4">🎓</div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-2 font-display">Parabéns, {userName || 'Aluno'}!</h3>
            <p className="text-slate-600 dark:text-slate-300 font-medium mb-2">Você concluiu o curso:</p>
            <p className="text-primary font-bold mb-6 font-display text-lg">{courseTitle}</p>
            <p className="text-xs text-slate-500 mb-8 font-mono">Data de conclusão: {today}</p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setShowCertificate(true)}
                className="w-full py-4 rounded-xl bg-primary hover:bg-primary-container text-white font-bold transition-colors shadow-md"
              >
                📜 Ver meu certificado
              </button>
              <button 
                onClick={() => {
                  const url = encodeURIComponent(window.location.href);
                  const text = encodeURIComponent(`Acabei de concluir o curso ${courseTitle} na Escola Digital! 🎉 Faça gratuitamente também: `);
                  window.open(`https://api.whatsapp.com/send?text=${text}${url}`, '_blank');
                }}
                className="w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#128C7E] text-white font-bold transition-colors shadow-md"
              >
                📱 Compartilhar no WhatsApp
              </button>
              <button 
                onClick={onClose}
                className="w-full py-4 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-bold transition-colors"
              >
                ➡️ Próximo curso
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50 hide-on-print">
              <h2 className="font-bold text-slate-800">Seu Certificado</h2>
              <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-700 bg-white rounded-full border shadow-sm">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Canvas */}
            <div className="p-8 pb-12 bg-white" ref={certificateRef}>
              <div className="border-[12px] border-double border-slate-200 p-8 text-center bg-white relative">
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary"></div>
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary"></div>

                <div className="text-6xl mb-4 text-center block">🎓</div>
                <h1 className="font-display font-black text-2xl text-slate-400 tracking-widest uppercase mb-12">Escola Digital</h1>
                
                <h2 className="font-display font-black text-4xl text-emerald-800 mb-8 uppercase tracking-tight">Certificado de Conclusão</h2>
                
                <p className="text-lg text-slate-500 italic mb-4">Certificamos que</p>
                <p className="text-3xl font-bold text-slate-900 border-b-2 border-slate-300 inline-block px-8 pb-2 mb-8">
                  {userName || 'Aluno Especial'}
                </p>
                
                <p className="text-lg text-slate-600 mb-4">concluiu com sucesso o curso</p>
                <p className="text-2xl font-bold text-primary mb-8 max-w-lg mx-auto leading-tight">
                  {courseTitle}
                </p>
                
                <div className="flex justify-center flex-wrap gap-4 text-sm font-bold text-slate-500 bg-slate-50 py-3 rounded-xl mb-12 border border-slate-100">
                  <span className="px-4 border-r border-slate-300">{moduleCount} módulos concluídos</span>
                  <span className="px-4">Aprovação: 100%</span>
                </div>
                
                <div className="flex justify-between items-end mt-16 text-slate-800 max-w-lg mx-auto">
                  <div className="text-center">
                    <p className="font-bold border-b border-black w-32 pb-1 inline-block text-lg">{today}</p>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mt-2 font-bold">Data de Emissão</p>
                  </div>
                  <div className="text-center">
                    <div className="w-32 border-b border-slate-800 flex items-center justify-center pb-2">
                       <span className="font-display font-black text-xl text-primary opacity-80" style={{fontFamily: 'cursive'}}>Escola Digital</span>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mt-2 font-bold">Diretoria de Ensino</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3 hide-on-print">
              <button 
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
              >
                🖨️ Imprimir
              </button>
              <button 
                onClick={handleShare}
                disabled={isCapturing}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#059669] hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                {isCapturing ? 'Gerando...' : '📱 Compartilhar Imagem'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
};
