import React from 'react';
import { ArrowLeft, FileText, Phone, Mail, ShieldAlert } from 'lucide-react';

interface TermsOfUseProps {
  onBack: () => void;
}

export const TermsOfUse: React.FC<TermsOfUseProps> = ({ onBack }) => {
  const whatsappNumber = "5511987654321";
  const displayWhatsapp = "(11) 98765-4321";

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 text-slate-800 text-left">
      {/* Voltar button */}
      <button 
        onClick={onBack} 
        className="mb-8 flex items-center text-sm font-semibold text-slate-500 hover:text-primary transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-5 h-5 mr-1.5 group-hover:-translate-x-1 transition-transform" /> Voltar para o Início
      </button>

      {/* Header section */}
      <div className="border-b border-slate-100 pb-6 mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-primary/10 p-2.5 rounded-2xl text-primary">
            <FileText className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contrato de Uso</span>
        </div>
        <h1 className="text-3xl font-black font-display text-slate-900 leading-tight">
          Termos de Uso
        </h1>
        <p className="text-xs text-slate-400 font-bold tracking-wide mt-2">
          Atualizado em junho de 2026
        </p>
      </div>

      {/* Main Content */}
      <div className="space-y-8 font-sans">
        
        {/* Section 1 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">1️⃣</span> 1. O QUE É A ESCOLA DIGITAL
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A Escola Digital é uma plataforma educacional de cursos sobre tecnologia para iniciantes.
          </p>
        </section>

        {/* Section 2 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">2️⃣</span> 2. ACESSO AOS CURSOS
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Ao realizar o pagamento, você recebe acesso vitalício ao curso adquirido, para uso pessoal e intransferível.
          </p>
        </section>

        {/* Section 3 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">3️⃣</span> 3. GARANTIA
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Se não ficar satisfeito com o conteúdo, devolvemos 100% do valor pago em até 7 dias após a compra.
          </p>
        </section>

        {/* Section 4 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">4️⃣</span> 4. PROPRIEDADE INTELECTUAL
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Todo o conteúdo é de propriedade da Escola Digital e não pode ser reproduzido, revendido ou distribuído sem autorização.
          </p>
        </section>

        {/* Section 5 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">5️⃣</span> 5. CONDUTA
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            É proibido compartilhar seu acesso com outras pessoas ou reproduzir o conteúdo para fins comerciais.
          </p>
        </section>

        {/* Section 6 */}
        <section className="bg-slate-50 border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">💬</span> 6. CONTATO E SUPORTE
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
            Em caso de dúvidas ou necessidade de suporte técnico ou financeiro, entre em contato conosco diretamente pelo canal oficial:
          </p>
          <div className="flex">
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base tracking-wide transition-all shadow-xs decoration-transparent w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Suporte via WhatsApp: {displayWhatsapp}</span>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};
