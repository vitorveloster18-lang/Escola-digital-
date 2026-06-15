import React from 'react';
import { Shield, TrendingUp, AlertTriangle, MessageSquare, BookOpen } from 'lucide-react';

export const ChapterZero: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed">
      {/* Intro Hero card */}
      <div className="p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-100 dark:border-emerald-950/30">
        <h3 className="font-display font-medium text-lg text-emerald-800 dark:text-emerald-400 mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          Seja Bem-vindo ao Guia Interativo
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          O WhatsApp se tornou o principal canal de comunicação do brasileiro. Com mais de <strong>150 milhões de usuários ativos</strong> no país, ele também se tornou o alvo favorito dos criminosos cibernéticos. Este e-book foi projetado para capacitar você e sua família a identificar, deter e reportar as fraudes virtuais mais comuns.
        </p>
      </div>

      {/* Estatísticas Alarmantes */}
      <div className="flex flex-col gap-4">
        <h3 className="font-display font-bold text-lg text-on-surface flex items-center gap-2">
          <div className="bg-primary/10 p-1.5 rounded-lg">
            <TrendingUp className="text-primary w-4 h-4" />
          </div>
          O Tamanho do Problema no Brasil (Dados Atuais)
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-3xl text-emerald-600">35 mil</span>
            <span className="text-xs font-bold text-on-surface uppercase tracking-wide">Tentativas diárias</span>
            <p className="text-[10px] text-on-surface-variant mt-1">De golpes envolvendo engenharia social e roubo de contas.</p>
          </div>
          
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-3xl text-primary">R$ 1.2B</span>
            <span className="text-xs font-bold text-on-surface uppercase tracking-wide">Prejuízo estimado</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Causado a cidadãos brasileiros apenas no último ano de atividade fraudulenta.</p>
          </div>

          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-3xl text-amber-600">65%</span>
            <span className="text-xs font-bold text-on-surface uppercase tracking-wide">Idosos afetados</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Formam o principal grupo psicologicamente atacado pelos criminosos.</p>
          </div>
        </div>
      </div>

      {/* Os Pilares da Defesa */}
      <div className="flex flex-col gap-4">
        <h3 className="font-display font-bold text-lg text-on-surface">🛡️ Os Três Pilares da Sua Blindagem</h3>
        <p className="text-xs text-on-surface-variant -mt-2">Todo golpe explora gatilhos comportamentais. Nossa defesa foca em:</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl flex gap-3 shadow-xs">
            <div className="bg-emerald-500/10 text-emerald-600 p-2 rounded-lg h-fit">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface font-semibold">1. Conhecimento Técnico</h4>
              <p className="text-xs text-on-surface-variant mt-1">Conhecer as ferramentas e travas de segurança nativas do WhatsApp, tais como a verificação em duas etapas (2FA).</p>
            </div>
          </div>
          
          {/* Prática no WhatsApp */}
          <div className="col-span-1 md:col-span-3 p-4 bg-tertiary/10 border border-tertiary/20 rounded-xl mt-2">
            <span className="practice-marker">:::pratica</span>
            <h4 className="font-bold text-sm text-tertiary mb-3 flex items-center gap-2">✅ Passo Essencial de Proteção no WhatsApp:</h4>
            <div className="space-y-4 text-[11px]">
              <div>
                <h5 className="font-bold text-on-surface">1️⃣ Abra seu WhatsApp</h5>
                <p>Toque nos três pontinhos no canto superior direito e depois em "Configurações".</p>
              </div>
              <div>
                <h5 className="font-bold text-on-surface">2️⃣ Acesse a Conta</h5>
                <p>Toque em "Conta" e depois em "Confirmação em duas etapas".</p>
              </div>
              <div>
                <h5 className="font-bold text-on-surface">3️⃣ Crie sua senha de 6 números</h5>
                <p>Toque em "Ativar", digite 6 números que você não vai esquecer e informe um e-mail de recuperação.</p>
              </div>
            </div>
            <span className="practice-marker">:::</span>
          </div>

          <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl flex gap-3 shadow-xs">
            <div className="bg-purple-500/10 text-purple-600 p-2 rounded-lg h-fit">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface font-semibold">2. Controle Emocional</h4>
              <p className="text-xs text-on-surface-variant mt-1">Identificar gatilhos psicológicos como a urgência, medo, surpresa e autoridade fake que forçam decisões impulsivas.</p>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl flex gap-3 shadow-xs">
            <div className="bg-amber-500/10 text-amber-600 p-2 rounded-lg h-fit">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-on-surface font-semibold">3. Verificação Dupla</h4>
              <p className="text-xs text-on-surface-variant mt-1">Criar o hábito inquebrável de ligar por canais convencionais ou realizar chamadas de vídeo antes de enviar dinheiro ou ceder códigos.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Regra de Ouro da Introdução */}
      <div className="bg-emerald-500/5 border border-emerald-100 dark:border-emerald-950/30 p-5 rounded-2xl flex gap-4 leading-relaxed shadow-xs">
        <div className="bg-emerald-600 text-white p-2 rounded-full h-fit flex-shrink-0">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1">REGRA MESTRE DA SEGURANÇA</p>
          <p className="text-sm font-semibold text-on-surface">
            Nenhuma instituição financeira, site de vendas (como OLX ou Mercado Livre) ou órgão de pesquisa oficial (Ministério da Saúde) jamais pedirá códigos de verificação recebidos por SMS no seu celular. Guarde isso para sempre!
          </p>
        </div>
      </div>
    </div>
  );
};
