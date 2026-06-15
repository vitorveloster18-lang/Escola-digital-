import React from 'react';
import { ArrowLeft, ShieldCheck, Mail, Phone, Lock, Eye } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  const whatsappNumber = "5511987654321";
  const displayWhatsapp = "(11) 98765-4321";
  const emailSupport = "vitor.veloster18@gmail.com";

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
            <Lock className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Documento Oficial</span>
        </div>
        <h1 className="text-3xl font-black font-display text-slate-900 leading-tight">
          Política de Privacidade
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
            <span className="text-lg">1️⃣</span> 1. DADOS QUE COLETAMOS
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Coletamos apenas: nome, e-mail e telefone fornecidos no cadastro, além do progresso nos cursos.
          </p>
        </section>

        {/* Section 2 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">2️⃣</span> 2. COMO USAMOS SEUS DADOS
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Seus dados são usados exclusivamente para liberar acesso aos cursos comprados e enviar atualizações sobre novos conteúdos.
          </p>
        </section>

        {/* Section 3 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">3️⃣</span> 3. COMPARTILHAMENTO
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Não vendemos, alugamos ou compartilhamos seus dados com terceiros.
          </p>
        </section>

        {/* Section 4 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">4️⃣</span> 4. SEGURANÇA
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Seus dados são armazenados com segurança e protegidos por criptografia.
          </p>
        </section>

        {/* Section 5 */}
        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">5️⃣</span> 5. SEUS DIREITOS
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Você pode solicitar a exclusão dos seus dados a qualquer momento pelo WhatsApp de suporte.
          </p>
        </section>

        {/* Section 6 */}
        <section className="bg-slate-50 border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <span className="text-lg">💬</span> 6. CONTATO
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
            Dúvidas? Fale conosco:
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm tracking-wide transition-all shadow-xs decoration-transparent"
            >
              <Phone className="w-4 h-4" />
              <span>Chamar no WhatsApp: {displayWhatsapp}</span>
            </a>
            <div className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold text-sm">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{emailSupport}</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
