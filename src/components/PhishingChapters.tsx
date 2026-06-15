import React, { useState } from 'react';
import { 
  Shield, 
  HelpCircle, 
  AlertTriangle, 
  AlertOctagon, 
  TrendingUp, 
  Users, 
  Clock, 
  CheckSquare, 
  ArrowRight, 
  PhoneCall, 
  Video, 
  CheckCircle2, 
  XCircle, 
  CreditCard, 
  Sparkles, 
  Info, 
  Eye, 
  FileText, 
  Smartphone,
  Mail,
  AlertCircle,
  Package,
  Gift,
  Globe,
  Lock,
  Unlock,
  Search,
  ArrowRightLeft,
  Copy
} from 'lucide-react';

/* ============================================================================
   INTRODUÇÃO PHISHING: LINKS PERIGOSOS E SITES FALSOS
   ============================================================================ */
export const PhishingIntro: React.FC = () => {
  return (
    <div id="phishing_intro_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* Intro Header */}
      <div className="p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl border border-blue-100 dark:border-blue-950/30">
        <h3 className="font-display font-black text-lg text-blue-800 dark:text-blue-400 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Phishing: A Pescaria Digital
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Você já recebeu uma mensagem no celular dizendo que sua encomenda foi taxada? Ou um e-mail avisando que sua conta no banco será bloqueada? Ou uma promoção imperdível com um link para clicar?
          Se sim, você já foi alvo de <strong>phishing</strong> — o golpe digital mais praticado no Brasil.
        </p>
      </div>

      {/* Estatísticas de Phishing */}
      <div className="flex flex-col gap-4">
        <h4 className="font-display font-bold text-lg text-on-surface flex items-center gap-2">
          <div className="bg-blue-100 dark:bg-blue-950/40 p-1.5 rounded-lg text-blue-700">
            <TrendingUp className="w-4 h-4" />
          </div>
          O Crime Cibernético Mais Praticado no Brasil
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-red-650">553 Mi</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Tentativas</span>
            <p className="text-[10px] text-on-surface-variant mt-1">De ataques de phishing registradas em apenas 12 meses no Brasil.</p>
          </div>
          
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-blue-600">1.5 Mi</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Por Dia</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Média de ocorrências diárias, equivalente a quase 3 tentativas por habitante.</p>
          </div>

          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-red-650">62% AL</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Liderança na AL</span>
            <p className="text-[10px] text-on-surface-variant mt-1">O Brasil detém a maior fatia (62%) de todos os ataques de phishing da América Latina.</p>
          </div>
        </div>
      </div>

      {/* Alerta de Segurança HTTPS */}
      <div className="bg-amber-500/5 border border-amber-200/50 p-5 rounded-2xl flex gap-4 leading-relaxed shadow-xs">
        <div className="bg-amber-500 text-white p-2.5 rounded-full h-fit flex-shrink-0 animate-pulse">
          <AlertOctagon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-display text-xs font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1">CONVENÇÃO DOS CRIMINOSOS DE 2026</p>
          <p className="text-sm font-semibold text-on-surface text-left">
            Estar em um site com <strong>"HTTPS" ou o cadeado cinza não garante segurança</strong>! Atualmente, os golpistas usam certificados SSL legítimos em <strong>55% dos sites de phishing</strong> para ganhar sua confiança de forma maliciosa.
          </p>
        </div>
      </div>

      {/* Call to action de Introdução */}
      <div className="p-5 bg-surface-container-low border border-outline-variant rounded-2xl">
        <p className="text-sm font-medium text-on-surface-variant">
          Este guia foi feito para te ensinar a ver o perigo antes de clicar. Com exemplos visuais e linguagem simples, você vai aprender a se proteger de todos os tipos de links falsos e sites fraudulentos.
        </p>
        <div className="mt-4 flex items-center gap-2 p-3 bg-red-500/10 border border-red-200 rounded-xl text-red-800 dark:text-red-300">
          <Shield className="w-5 h-5 text-red-555 shrink-0" />
          <span className="text-xs sm:text-sm font-bold">Regra de Ouro: Na dúvida, NÃO clique. Digite o site oficial diretamente no navegador.</span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 1: SMS FALSO (SMISHING)
   ============================================================================ */
interface ChapterOnePhishingProps {
  activeSub: 'c81_pix' | 'c82_pix' | 'c11_phish' | 'c12_phish'; // compatible with general activeSub types
  onChangeSub: (sub: 'c11_phish' | 'c12_phish') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterOnePhishing: React.FC<ChapterOnePhishingProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  // Normalize active state for this specific chapter
  const currentSub = activeSub === 'c12_phish' ? 'c12_phish' : 'c11_phish';

  return (
    <div id="phishing_chapter1_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          O que é Smishing?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          <strong>"Smishing"</strong> é o nome do golpe de phishing que chega por SMS (mensagem de texto para celular). Os criminosos enviam mensagens fraudulentas disfarçadas de ofertas ou alertas de segurança altamente urgentes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-white/65 dark:bg-white/5 rounded-xl border border-outline-variant/50 text-xs">
            <span className="font-bold text-red-650 font-display block mb-1">🚨 VETOR EM EXPANSÃO</span>
            O WhatsApp e SMS em massa são canais preferidos. O smishing de marcas bem estabelecidas representou quase <strong>40% de todas as ameaças móveis</strong>, com um crescimento assustador superior a <strong>300%</strong>.
          </div>
          <div className="p-4 bg-white/65 dark:bg-white/5 rounded-xl border border-outline-variant/50 text-xs">
            <span className="font-bold text-blue-600 font-display block mb-1">⚙️ COMO FUNCIONA</span>
            Você recebe uma mensagem como se viesse de bancos reais, Correios ou Receita Federal. Ela induz um pânico repentino ("agência bloqueada", "encomenda presa") e fornece um link para resolver isso de imediato.
          </div>
        </div>
      </div>

      {/* Simulação Selector Tabs */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Conversas Simuladas</span>
          <h4 className="font-display font-black text-base text-on-surface">📱 EXEMPLOS REAIS DE SMS MALICIOSO</h4>
          <p className="text-xs text-on-surface-variant">Selecione o cenário abaixo para inspecionar os detalhes cruciais das mensagens:</p>
        </div>

        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-xs font-display">
          <button
            onClick={() => onChangeSub('c11_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c11_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            💳 1.1 Falso SMS Bradesco ("Compra Aprovada")
          </button>
          <button
            onClick={() => onChangeSub('c12_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c12_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🎁 1.2 "Pontos Nubank Expirando"
          </button>
        </div>

        {/* Dynamic Chapter Subcontent */}
        {currentSub === 'c11_phish' ? (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            {/* Header Metadata */}
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 1.1</span>
              <span>Dona Marta recebe um SMS afirmando que houve um débito indevido de segurança.</span>
            </div>

            {/* Conversation Flow Mock */}
            <div className="flex flex-col gap-3 max-w-md mx-auto w-full bg-slate-150 dark:bg-zinc-950 p-4 rounded-2xl border border-outline-variant/60 shadow-inner">
              <div className="bg-white dark:bg-neutral-900 border border-outline-variant/50 text-xs p-3 rounded-2xl shadow-xs flex flex-col gap-1 relative overflow-hidden">
                <div className="flex justify-between text-[10px] text-gray-500 font-bold mb-1">
                  <span>De: Bradesco</span>
                  <span>SMS</span>
                </div>
                <p className="text-on-surface leading-snug">
                  "BRADESCO INFORMA: Compra de R$ 2.489,00 aprovada no seu cartão final 7823. Caso não reconheça, clique aqui para cancelar: <strong className="text-red-500 underline break-all">www.bradesc0-seguranca.com/cancelar</strong>"
                </p>
                <div className="absolute right-1 bottom-1 text-[8px] text-gray-400">09:15</div>
              </div>

              {/* Chat interaction logic */}
              <div className="flex flex-col gap-2.5 mt-3">
                <div className="flex gap-2 justify-start items-start">
                  <div className="bg-amber-100 text-amber-800 font-bold px-2 py-1 rounded text-[10px] shrink-0 mt-0.5">Dona Marta</div>
                  <div className="bg-white dark:bg-neutral-900 text-xs px-3 py-2 rounded-2xl border border-outline-variant shadow-2xs max-w-[85%] text-left">
                    <p className="font-semibold text-red-650">(Em pânico) Meu Deus! Eu não fiz essa compra! Preciso cancelar agora!</p>
                  </div>
                </div>

                <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs">
                  <strong>⚠️ O que aconteceu na verdade:</strong>
                  <p className="mt-1">
                    Não houve nenhuma compra real. O SMS era falso. Dona Marta clicou no link e abriu uma página idêntica ao site oficial do Bradesco. Confiando nela, preencheu seu CPF, agência, conta e senha do cartão.
                  </p>
                  <p className="mt-1 font-bold">
                    Ao digitar seus dados na página falsa, entregou tudo nas mãos dos criminosos, que limparam sua conta lícita em poucos minutos.
                  </p>
                </div>
              </div>
            </div>

            {/* Sinais de Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant">
              <h5 className="font-display font-black text-sm text-red-650 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                🔴 DETECTE OS SINAIS DE ALERTA:
              </h5>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Sinal 1:</span>
                  <span>O link fraudulento era <strong>"bradesc0-seguranca.com"</strong> — contendo um ZERO no lugar da letra "o". O domínio real oficial do banco é <code>bradesco.com.br</code>.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Sinal 2:</span>
                  <span>Bancos reais <strong>NUNCA</strong> enviam links rápidos por SMS solicitando o cancelamento de compras sob pena de débito.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Sinal 3:</span>
                  <span>Manipulação de desespero: a ordem cria extrema urgência financeira para te forçar a clicar sem raciocinar.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Sinal 4:</span>
                  <span>Solicitação de senhas: nenhum banco te pedirá senhas secretas ou de cartão por meio de mensagens de SMS.</span>
                </div>
              </div>
            </div>

            {/* O Que Fazer */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200">
              <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ✅ O QUE DONA MARTA DEVERIA TER FEITO:
              </h5>
              <ul className="list-disc pl-4 text-xs flex flex-col gap-1">
                <li><strong>NÃO clicar no link</strong> sob nenhuma hipótese.</li>
                <li>Abrir o aplicativo oficial que você baixou na Play Store/App Store e checar seu extrato líquido.</li>
                <li>Ligar voluntariamente para o número oficial impresso no <strong>verso do seu cartão físico</strong> de crédito.</li>
                <li className="font-bold">Lembrar: Banco nunca manda link por SMS para cancelar compras de cartão.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            {/* Header Metadata */}
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 1.2</span>
              <span>Roberto recebe um SMS prometendo resgate imediato de prêmios fictícios.</span>
            </div>

            {/* Conversation Flow Mock - Case 2 */}
            <div className="flex flex-col gap-3 max-w-md mx-auto w-full bg-slate-150 dark:bg-zinc-950 p-4 rounded-2xl border border-outline-variant/60 shadow-inner">
              <div className="bg-white dark:bg-neutral-900 border border-outline-variant/50 text-xs p-3 rounded-2xl shadow-xs flex flex-col gap-1 relative overflow-hidden">
                <div className="flex justify-between text-[10px] text-gray-500 font-bold mb-1">
                  <span>De: NuRecompensas</span>
                  <span>SMS</span>
                </div>
                <p className="text-on-surface leading-snug">
                  "Seus 48.750 pontos Nubank expiram AMANHA! Troque agora por cashback ou milhas antes que perca tudo: <strong className="text-red-500 underline break-all">www.nu-recompensas-troca.com</strong>"
                </p>
                <div className="absolute right-1 bottom-1 text-[8px] text-gray-400">14:02</div>
              </div>

              {/* Chat action box */}
              <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs">
                <strong>⚠️ O que aconteceu na verdade:</strong>
                <p className="mt-1">
                  Roberto caiu na pressão do escasso tempo ("expira AMANHÃ") e clicou no link. Ele fez login digitando o seu CPF e senha do Nubank na página falsa.
                </p>
                <p className="mt-1 font-bold">
                  Com estes dados de acesso, os hackers conseguiram entrar no app oficial e roubaram o dinheiro guardado na sua conta instantaneamente.
                </p>
              </div>
            </div>

            {/* Sinais de Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant">
              <h5 className="font-display font-black text-sm text-red-650 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                🔴 MAPEANDO AS INFRAÇÕES:
              </h5>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Canal:</span>
                  <span>O remetente <strong>"NuRecompensas"</strong> não possui canais lícitos. Mensagens oficiais de bancos são centralizadas em canais curtos verificados.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Endereço:</span>
                  <span>O link <code>nu-recompensas-troca.com</code> não é o site <code>nubank.com.br</code>.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Pressão:</span>
                  <span>"Seus pontos expiram AMANHÃ" serve para que a vítima aja sem raciocinar friamente.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650">❌ Senha:</span>
                  <span>Solicitar que você mude do app móvel para uma página genérica e digite a senha mestra é indício definitivo de fraude.</span>
                </div>
              </div>
            </div>

            {/* A Regra de Proteção */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200">
              <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                🔒 REGRA QUE SALVA VIDAS FINANCEIRAS:
              </h5>
              <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                "Nunca clique em links recebidos por SMS se você não solicitou ativamente aquele contato de autenticação. Também não compartilhe senhas ou códigos por mensagem e certifique-se de ativar filtros de spam de mensagens no seu celular."
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 2: E-MAIL FALSO
   ============================================================================ */
interface ChapterTwoPhishingProps {
  activeSub: 'c81_pix' | 'c82_pix' | 'c21_phish' | 'c22_phish'; // compatible with general activeSub types
  onChangeSub: (sub: 'c21_phish' | 'c22_phish') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterTwoPhishing: React.FC<ChapterTwoPhishingProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  // Normalize active state for this specific chapter
  const currentSub = activeSub === 'c22_phish' ? 'c22_phish' : 'c21_phish';

  return (
    <div id="phishing_chapter2_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Mail className="w-5 h-5 text-primary" />
          A Engenharia do E-mail Falso
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Os golpistas enviam e-mails com layouts superconvincentes, com o logotipo oficial e um texto que parece profissional de atendimento. Você recebe uma notificação com um assunto extremamente atraente ou alarmante: faturas em atraso com desconto, cancelamentos imediatos de assinaturas ou invasões simuladas.
        </p>

        {/* Clone Phishing Callout */}
        <div className="mt-4 p-4 bg-blue-500/5 border border-blue-200/50 rounded-xl">
          <p className="text-xs text-on-surface-variant font-medium">
            <strong>⚠️ Clone Phishing em 2026:</strong> Nesta perigosa variação de engenharia social, os criminosos copiam de forma exata um e-mail legítimo de uma empresa que a vítima de fato já recebeu no passado, apenas alterando links internos e anexos para arquivos maliciosos. Como o layout parece lícito, a vítima é ludibriada em segundos.
          </p>
        </div>
      </div>

      {/* COMPARAÇÃO INFOGRÁFICA INTERATIVA */}
      <div className="flex flex-col gap-4 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-sm">
        <h4 className="font-display font-black text-base text-on-surface flex items-center gap-2">
          <Info className="w-5 h-5 text-primary" />
          📊 INFOGRÁFICO: COMO IDENTIFICAR UM E-MAIL FALSO
        </h4>
        <p className="text-xs text-on-surface-variant">
          Passe o mouse ou examine com atenção estes 7 pontos chaves antes de realizar qualquer clique:
        </p>

        {/* Infographic Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low">
                <th className="p-2 sm:p-3 font-display font-bold text-on-surface">#</th>
                <th className="p-2 sm:p-3 font-display font-bold text-on-surface">Onde olhar</th>
                <th className="p-2 sm:p-3 font-display font-bold text-on-surface">O que procurar</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">1</td>
                <td className="p-2 sm:p-3 font-semibold">Remetente</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">
                  O endereço real (não o nome visual exibido). Exemplo: <code>@bb.com.br</code> é oficial, já <code>@bancodobrasil-atendimento.net</code> é farsa completa.
                </td>
              </tr>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">2</td>
                <td className="p-2 sm:p-3 font-semibold">Assunto</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">Tom alarmista agressivo: "URGENTE", "Bloqueio de cartão", "Acesso Suspeito".</td>
              </tr>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">3</td>
                <td className="p-2 sm:p-3 font-semibold">Saudação</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">Início genérico como "Prezado cliente" ou "Caro usuário", pois eles disparam em lote e não possuem seu nome real cadastrado.</td>
              </tr>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">4</td>
                <td className="p-2 sm:p-3 font-semibold">Corpo do Texto</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">Formatação ligeiramente desalinhada, erros gramaticais ou ameaças rígidas de bloqueio judicial repentino.</td>
              </tr>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">5</td>
                <td className="p-2 sm:p-3 font-semibold">Links / Botões</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">
                  <strong>Passe o mouse por cima SEM CLICAR</strong> para revelar a URL real na barra inferior. Se a URL apontar para domínios estranhos, descarte na hora.
                </td>
              </tr>
              <tr className="border-b border-outline-variant/55 hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">6</td>
                <td className="p-2 sm:p-3 font-semibold">Anexos</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">Arquivos que terminam em <code>.exe</code>, <code>.zip</code> ou <code>.apk</code> contêm vírus perigosos prontos para infetar e espiar dados.</td>
              </tr>
              <tr className="border-b hover:bg-surface-container-low/30">
                <td className="p-2 sm:p-3 font-bold text-red-500">7</td>
                <td className="p-2 sm:p-3 font-semibold">Rodapé</td>
                <td className="p-2 sm:p-3 text-on-surface-variant">Informações corporativas, CNPJ ou contatos reais de ouvidoria ausentes ou extremamente genéricos.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulator Selector Tabs Case 2 */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Análise de E-mails</span>
          <h4 className="font-display font-black text-base text-on-surface">📧 EXEMPLOS REAIS DE PHISHING DE CORREIO ELETRÔNICO</h4>
          <p className="text-xs text-on-surface-variant">Escolha uma aba para dissecar os golpes de falsos e-mails:</p>
        </div>

        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-xs font-display">
          <button
            onClick={() => onChangeSub('c21_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c21_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🏦 2.1 E-mail do Banco do Brasil ("Acesso Suspeito")
          </button>
          <button
            onClick={() => onChangeSub('c22_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c22_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🎬 2.2 Falsa Mudança na Netflix ("Assinatura Suspensa")
          </button>
        </div>

        {/* Interactive email displays */}
        {currentSub === 'c21_phish' ? (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 2.1</span>
              <span>Dona Lúcia abre o e-mail abaixo alertando-a sobre atividades falsas em outro estado.</span>
            </div>

            {/* Email Box Interface */}
            <div className="flex flex-col border border-outline-variant/80 rounded-xl bg-slate-50 dark:bg-zinc-950 p-4 max-w-lg mx-auto w-full shadow-inner text-xs">
              {/* Fake Email Header */}
              <div className="flex flex-col gap-1 border-b border-outline-variant/60 pb-3">
                <p><strong>De:</strong> <span className="text-red-500 font-mono">seguranca@bancodobrasil-atendimento.net</span></p>
                <p><strong>Assunto:</strong> <span className="text-red-650 font-semibold">⚠️ Acesso suspeito detectado na sua conta!</span></p>
              </div>

              {/* Email Content Body */}
              <div className="bg-white dark:bg-neutral-900 p-4 rounded-xl border border-outline-variant/40 mt-3 flex flex-col gap-3">
                <p>Prezada Lúcia,</p>
                <p>Detectamos um acesso não autorizado à sua conta em 11/05/2026 às 03:42, a partir de um dispositivo desconhecido em Recife-PE.</p>
                <p>Para proteger sua conta, clique no botão abaixo e confirme sua identidade:</p>
                
                {/* Fake action button */}
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg mx-auto w-fit text-center uppercase tracking-wide cursor-pointer transition-colors shadow-xs active:scale-95">
                  Verificar Minha Identidade
                </button>

                <p className="text-amber-700 font-semibold text-[11px] bg-amber-50 p-2 rounded-md border border-amber-100 mt-2">
                  Se não responder, sua conta será bloqueada permanentemente em 24 horas.
                </p>
                <p className="text-gray-500">Atencientemente,<br />Equipe de Segurança — Banco do Brasil</p>
              </div>
            </div>

            {/* Simulated Result Box */}
            <div className="bg-red-55/15 dark:bg-red-950/20 text-red-900 dark:text-red-350 p-4 rounded-xl border border-red-200/50 text-xs">
              <strong>⚠️ A Conseqüência do Golpe:</strong>
              <p className="mt-1">
                Dona Lúcia assustou-se e clicou no botão. Ao ser direcionada para um site falso idêntico ao do Banco do Brasil, inseriu agência, conta, senha e código do cartão. Os meliantes receberam todos os dados na hora em seu painel secreto.
              </p>
            </div>

            {/* Sinais De Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant text-xs flex flex-col gap-2">
              <span className="font-display font-black text-red-650 inline-flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                SINAIS DE FRAUDE DESTACADOS:
              </span>
              <p>
                <strong>❌ Endereço Falso:</strong> O domínio emissor termina em <code>.net</code> no endereço <code>seguranca@bancodobrasil-atendimento.net</code>. Domínios de e-mails oficiais do BB utilizam obrigatoriamente <code>@bb.com.br</code>.
              </p>
              <p>
                <strong>❌ Ameaça de Prazo:</strong> Bancos não te notificam estabelecendo prazos limite como 24 horas sob agressões de exclusão ou bloqueios forçados.
              </p>
              <p>
                <strong>❌ Prazos por E-mails:</strong> Credenciais sensíveis e senhas mestras jamais serão questionadas por cartas eletrônicas ou mensagens casuais.
              </p>
            </div>

            {/* O que fazer */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs">
              <h5 className="font-display font-black text-emerald-800 dark:text-emerald-400 mb-2">✅ CONDUTA IMPECÁVEL DE SEGURANÇA:</h5>
              <ul className="list-disc pl-4 flex flex-col gap-1 text-on-surface-variant">
                <li>Antes de agir, verifique minuciosamente o endereço completo de remetente lendo o domínio de cabeçalho.</li>
                <li><strong>NUNCA clique em botões coloridos de ações</strong> como "Verificar Conta" ou "Saldar Pendência" contidos em e-mails.</li>
                <li>Abra uma aba separada no seu navegador de internet móvel e digite com as próprias mãos a URL real e segura (ex: <code>bb.com.br</code>).</li>
                <li>Fale com o suporte real ouvidor pelo número carimbado atrás do seu cartão em caso de desconfianças.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 2.2</span>
              <span>Pedro recebe um alerta que o faz achar que perderá sua conta da Netflix.</span>
            </div>

            {/* Email Box Interface Case 2 */}
            <div className="flex flex-col border border-outline-variant/80 rounded-xl bg-slate-50 dark:bg-zinc-950 p-4 max-w-lg mx-auto w-full shadow-inner text-xs">
              {/* Email meta */}
              <div className="flex flex-col gap-1 border-b border-outline-variant/60 pb-3">
                <p><strong>De:</strong> <span className="text-red-500 font-mono">noreply@netflix-billing.com</span></p>
                <p><strong>Assunto:</strong> <span className="text-red-650 font-semibold">Sua assinatura Netflix foi suspensa — atualize seus dados</span></p>
              </div>

              {/* Email Body */}
              <div className="bg-white dark:bg-neutral-900 p-4 rounded-xl border border-outline-variant/40 mt-3 flex flex-col gap-3">
                <p>Olá,</p>
                <p>Não conseguimos processar seu último pagamento. Para evitar a perda definitiva do acesso à sua conta, atualize suas informações de pagamento clicando no link abaixo:</p>
                
                {/* Fake action button */}
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-5 rounded-lg mx-auto w-fit text-center cursor-pointer transition-transform active:scale-95">
                  Atualizar Pagamento
                </button>

                <p className="text-red-600 font-semibold text-[11px] bg-red-50 p-2 rounded-md border border-red-100">
                  Se você não atualizar seus dados em no máximo 48 horas, sua assinatura será permanentemente cancelada.
                </p>
                <p className="text-gray-500">Equipe Netflix</p>
              </div>
            </div>

            {/* Sinais De Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant text-xs flex flex-col gap-2">
              <span className="font-display font-black text-red-650 inline-flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                SINAIS COLETADOS DA FRAUDE:
              </span>
              <p>
                <strong>❌ Remetente Fraudador:</strong> O endereço <code>netflix-billing.com</code> é falso. E-mails reais de faturamento da marca procedem exclusivamente sob o domínio @netflix.com.
              </p>
              <p>
                <strong>❌ Saudação Ampla e Padrão:</strong> Um mero "Olá" sem o nome cadastrado do assinante é indício indubitável de mensagens em massa automatizadas disparadas por golpistas.
              </p>
              <p>
                <strong>❌ Ultimato Apressado:</strong> Avisos de suspensões definitivas ou cancelamento final em 48 horas servem para criar receio e induzir erros operacionais rápidos do usuário.
              </p>
            </div>

            {/* O que fazer */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs text-on-surface">
              <h5 className="font-display font-black text-emerald-800 dark:text-emerald-400 mb-1">✅ CONSELHO DE PRESERVAÇÃO:</h5>
              <p className="text-emerald-950 font-medium">
                Pedro deve ignorar este e-mail enganoso. Em vez de clicar em links de terceiros, ele deve abrir o navegador seguro, acessar diretamente <code>netflix.com</code> fazendo seu login oficial de forma lícita, ou conferir as faturas pelo aplicativo oficial instalado em sua Smart TV ou dispositivo móvel. Depois disso, Pedro deve <strong>deletar o e-mail fraudulento e marcá-lo como Spam</strong>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 3: RASTREAMENTO FALSO DE ENCOMENDA
   ============================================================================ */
interface ChapterThreePhishingProps {
  activeSub: 'c31_phish' | 'c32_phish';
  onChangeSub: (sub: 'c31_phish' | 'c32_phish') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterThreePhishing: React.FC<ChapterThreePhishingProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  const currentSub = activeSub === 'c32_phish' ? 'c32_phish' : 'c31_phish';

  return (
    <div id="phishing_chapter3_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          Rastreamento Falso de Encomendas
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          O golpe do falso rastreio de encomendas voltou a ganhar força em 2025, impulsionado pelo uso massivo de mensagens SMS para enganar consumidores. Criminosos intensificaram as campanhas ao longo do ano, explorando o hábito de acompanhar entregas feitas pelo comércio eletrônico. Os golpistas enviam mensagens que simulam comunicações de transportadoras conhecidas, informando supostos problemas na entrega e solicitando ações urgentes, como atualização de endereço ou pagamento de taxas.
        </p>
        <div className="mt-4 p-4 bg-blue-500/5 border border-blue-200/50 rounded-xl text-xs">
          <p className="font-bold text-red-650 font-display block mb-1">⚙️ A INFRAESTRUTURA POR TRÁS: O DARCULA</p>
          Os pesquisadores identificaram que diversas campanhas compartilham a mesma base tecnológica, associada ao <strong>Darcula</strong>, uma plataforma de phishing criada em 2023. O serviço funciona como um modelo comercial voltado a criminosos, oferecendo mais de 20 mil domínios falsos e centenas de modelos prontos para imitar instituições.
        </div>
      </div>

      {/* Simulação Selector Tabs */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Conversas Simuladas</span>
          <h4 className="font-display font-black text-base text-on-surface">📦 EXEMPLOS REAIS DE FALSOS RASTREIOS</h4>
          <p className="text-xs text-on-surface-variant">Selecione o cenário abaixo para inspecionar os detalhes cruciais das fraudes:</p>
        </div>

        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-[11px] sm:text-xs font-display">
          <button
            onClick={() => onChangeSub('c31_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c31_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            📬 3.1 SMS dos "Correios" (Taxação Alfandegária)
          </button>
          <button
            onClick={() => onChangeSub('c32_phish')}
            className={`flex-1 py-2.5 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${currentSub === 'c32_phish' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🚚 3.2 WhatsApp da "Total Express Entregas"
          </button>
        </div>

        {/* Dynamic Chapter Subcontent */}
        {currentSub === 'c31_phish' ? (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 3.1</span>
              <span>Ana comprou algo na internet e está esperando chegar. Ela recebe o seguinte SMS:</span>
            </div>

            {/* Conversation Flow Mock */}
            <div className="flex flex-col gap-3 max-w-md mx-auto w-full bg-slate-150 dark:bg-zinc-950 p-4 rounded-2xl border border-outline-variant/60 shadow-inner">
              <div className="bg-white dark:bg-neutral-900 border border-outline-variant/50 text-xs p-3 rounded-2xl shadow-xs flex flex-col gap-1 relative overflow-hidden">
                <div className="flex justify-between text-[10px] text-gray-500 font-bold mb-1">
                  <span>De: Correios</span>
                  <span>SMS</span>
                </div>
                <p className="text-on-surface leading-snug">
                  "CORREIOS: Sua encomenda BR8274916352XX foi TAXADA pela alfândega. Valor da taxa: R$ 87,50. Pague agora para liberar: <strong className="text-red-500 underline break-all font-mono">www.correios-encomenda-taxa.com/pagar</strong>"
                </p>
                <div className="absolute right-1 bottom-1 text-[8px] text-gray-400 font-mono">11:15</div>
              </div>

              <div className="flex flex-col gap-2.5 mt-3">
                <div className="flex gap-2 justify-start items-start">
                  <div className="bg-amber-100 text-amber-800 font-bold px-2 py-1 rounded text-[10px] shrink-0 mt-0.5">Ana</div>
                  <div className="bg-white dark:bg-neutral-900 text-xs px-3 py-2 rounded-2xl border border-outline-variant shadow-2xs max-w-[85%] text-left">
                    <p className="font-semibold text-amber-900 leading-snug">(Pensa) "Deve ser minha compra da Shopee!" — clica no link</p>
                  </div>
                </div>

                {/* Fake Web Page */}
                <div className="border border-outline-variant rounded-xl bg-white dark:bg-neutral-950 p-3.5 my-2">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2 border-b pb-1 font-mono">🌐 Página falsa (correios-encomenda-taxa.com)</p>
                  <div className="flex flex-col gap-1.5 text-xs">
                    <p><strong>Código de rastreio:</strong> BR8274916352XX ✅</p>
                    <p><strong>Status:</strong> <span className="text-red-650 font-bold">Retida na alfândega ❌</span></p>
                    <p><strong>Taxa:</strong> R$ 87,50</p>
                    <button className="bg-green-650 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-center mt-2 text-xs cursor-pointer">
                      PAGAR VIA PIX
                    </button>
                  </div>
                </div>
                <p className="text-xs italic text-on-surface-variant font-sans">(Ana clica em "Pagar via Pix" e realiza o pagamento)</p>
              </div>

              <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs">
                <strong>⚠️ O que aconteceu na verdade:</strong>
                <p className="mt-1">
                  Não existia nenhuma encomenda taxada. O golpista enviou milhares de SMS iguais, apostando que muitas pessoas estariam esperando alguma mercadoria. Ana acreditou. O site "correios-encomenda-taxa.com" era falso e os R$ 87,50 foram para a conta do criminoso.
                </p>
              </div>
            </div>

            {/* Sinais de Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant">
              <h5 className="font-display font-black text-sm text-red-650 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                🔴 DETECTE OS SINAIS DE ALERTA:
              </h5>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Sinal 1:</span>
                  <span>O site era <strong>"correios-encomenda-taxa.com"</strong> — FALSO. O site verdadeiro oficial dos Correios é somente <code>correios.com.br</code>.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Sinal 2:</span>
                  <span>Correios <strong>NUNCA</strong> cobram taxas por meio de mensagens de SMS.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Sinal 3:</span>
                  <span>Pagamento por Pix direto no link — esse procedimento não é adotado pela estatal.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Sinal 4:</span>
                  <span>A pressa imposta: "pague agora para liberar" é gatilho mental para forçar ação inconsciente.</span>
                </div>
              </div>
            </div>

            {/* O Que Fazer */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200">
              <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ✅ O QUE ANA DEVERIA TER FEITO:
              </h5>
              <ul className="list-disc pl-4 text-xs flex flex-col gap-1">
                <li>Abrir o navegador e digitar por conta própria <code>www.correios.com.br</code></li>
                <li>Rastrear a encomenda pelo código real no site oficial usando a seção <strong>"Minhas Importações"</strong>.</li>
                <li>Ligar para os Correios se persistir a dúvida: <strong>3003-0100</strong>.</li>
                <li className="font-bold">Lembrar: Taxas alfandegárias lícitas só são pagas dentro da sua conta pessoal no portal oficial dos Correios, nunca por Pix rápidos avulsos em links recebidos de fora.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
              <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Caso 3.2</span>
              <span>Rodrigo recebe uma mensagem de WhatsApp de um número com foto de transportadora.</span>
            </div>

            {/* Conversation Flow Mock - Case 3.2 */}
            <div className="flex flex-col gap-3 max-w-md mx-auto w-full bg-slate-150 dark:bg-zinc-950 p-4 rounded-2xl border border-outline-variant/60 shadow-inner">
              <div className="bg-white dark:bg-neutral-900 border border-outline-variant/50 text-xs p-3 rounded-2xl shadow-xs flex flex-col gap-1.5 relative overflow-hidden">
                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold mb-1 border-b pb-1 font-sans">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Total Express Entregas 📦</span>
                </div>
                <p className="text-on-surface leading-snug">
                  "Olá Rodrigo! Tentamos entregar sua encomenda hoje, mas não tinha ninguém no endereço."
                </p>
                <p className="text-on-surface leading-snug">
                  "Para reagendar a entrega, precisamos confirmar seus dados:<br />
                  1️⃣ Nome completo<br />
                  2️⃣ CPF<br />
                  3️⃣ Endereço atualizado"
                </p>
                <p className="text-on-surface leading-snug">
                  "Ou acesse o link para reagendar: <strong className="text-red-500 underline break-all font-mono">www.totalexpress-reagendar.com</strong>"
                </p>
                <p className="text-amber-800 font-bold leading-snug">
                  "A encomenda ficará disponível por apenas 48h."
                </p>
                <div className="absolute right-1 bottom-1 text-[8px] text-gray-400 font-mono">14:20</div>
              </div>

              <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs">
                <strong>⚠️ O que houve de verdade:</strong>
                <p className="mt-1">
                  Criminosos se passam pela Total Express (parceira de gigantes de e-commerce como a Amazon) para forçar as pessoas a inserirem dados confidenciais ou a pagarem falsas taxas de reenvio. No Brasil, golpistas se passaram pela Total Express para solicitar pagamentos indevidos.
                </p>
              </div>
            </div>

            {/* Sinais de Alerta */}
            <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant">
              <h5 className="font-display font-black text-sm text-red-650 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                🔴 MAPEANDO AS INFRAÇÕES:
              </h5>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Exigências:</span>
                  <span>Transportadoras reais <strong>não solicitam CPF de forma avulsa</strong> ou preenchimento de endereços pelo WhatsApp.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Endereço:</span>
                  <span>O site <code>totalexpress-reagendar.com</code> é falso. O domínio oficial é lícito e atrelado às verificações dentro do site de compras.</span>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="font-extrabold text-red-650 text-left shrink-0">❌ Pressão:</span>
                  <span>O limite de "48 horas" cria urgência falsa para forçar o clique imediato.</span>
                </div>
              </div>
            </div>

            {/* O que fazer */}
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200">
              <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ✅ O QUE RODRIGO DEVERIA FAZER:
              </h5>
              <ul className="list-disc pl-4 text-xs flex flex-col gap-1">
                <li>Verificar o status do rastreamento direto na plataforma onde fez a compra (Amazon, Shopee, Mercado Livre, etc.).</li>
                <li><strong>Nunca</strong> fornecer CPF ou dados pessoais a números desconhecidos no WhatsApp.</li>
                <li>Bloquear e denunciar imediatamente o remetente.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 4: PROMOÇÕES FALSAS
   ============================================================================ */
export const ChapterFourPhishing: React.FC = () => {
  return (
    <div id="phishing_chapter4_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          A Armadilha das Promoções Falsas
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Os golpistas criam anúncios extremamente sedutores em redes sociais fingindo ser de redes grandes nacionais. A Serasa Experian identificou <strong>37.845 anúncios, perfis, páginas e aplicativos falsos</strong> ao longo de 2025, criados especificamente para ludibriar internautas ao mimetizar marcas famosas. Do montante mapeado, horrorosos <strong>77% originaram-se em plataformas de mídias sociais</strong> (como Instagram e Facebook). Os criminosos usam nomes de marcas populares para vender produtos inexistentes a preços irrisórios, roubando dados de cartão de crédito e dados pessoais.
        </p>

        {/* Onde aparecem */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs">
          <div className="p-3 bg-white dark:bg-neutral-900 border border-outline-variant/60 rounded-xl">
            <strong>📱 Anúncios Pagos no Instagram/Facebook</strong>
            <p className="text-on-surface-variant mt-1">Perfis com nomes idênticos e logos oficiais simulam postagens ou "Stories" promocionais patrocinados.</p>
          </div>
          <div className="p-3 bg-white dark:bg-neutral-900 border border-outline-variant/60 rounded-xl">
            <strong>💬 Correntes do WhatsApp</strong>
            <p className="text-on-surface-variant mt-1">Links espalhados com pretexto de responder testes rápidos ou brindes de sorteios.</p>
          </div>
          <div className="p-3 bg-white dark:bg-neutral-900 border border-outline-variant/60 rounded-xl">
            <strong>🔍 Links Patrocinados no Google</strong>
            <p className="text-on-surface-variant mt-1">Sites clonados comprando palavras-chave para ficarem no topo das buscas do Google.</p>
          </div>
          <div className="p-3 bg-white dark:bg-neutral-900 border border-outline-variant/60 rounded-xl">
            <strong>📧 E-mails de Liquidação Extrema</strong>
            <p className="text-on-surface-variant mt-1">Cartas com timers e avisos bombásticos de esgotamento iminente.</p>
          </div>
        </div>
      </div>

      {/* Exemplo Prático */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs">
        <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans mb-4">
          <span className="bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">SIMULAÇÃO 4.1</span>
          <span>Fernanda vê um post patrocinado enquanto explora o feed do Instagram:</span>
        </div>

        <div className="flex flex-col gap-4 max-w-md mx-auto w-full bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl border border-outline-variant/80">
          {/* Card Simulated Instagram Post */}
          <div className="bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl overflow-hidden text-xs">
            <div className="p-3 flex items-center justify-between border-b">
              <div className="flex items-center gap-2 font-bold">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-[9px] font-black">ML</div>
                <span>@magazineluiza.ofertas.especiais</span>
              </div>
              <span className="text-[10px] text-primary font-bold">Patrocinado • Compra segura</span>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-blue-750 to-indigo-900 text-white flex flex-col gap-1.5 text-center py-6">
              <p className="font-extrabold text-[11px] uppercase tracking-wider text-yellow-355">Mega Liquidação de Aniversário! 🎂</p>
              <h5 className="font-black text-sm uppercase leading-tight">Smart TV 55" 4K — De <del>R$ 3.299</del> por R$ 899!</h5>
              <p className="text-[10px]">📱 iPhone 15 — De <del>R$ 5.999</del> por R$ 1.299!</p>
              <p className="text-[10px]">🎧 AirPods Pro — De <del>R$ 1.899</del> por R$ 299!</p>
              <span className="bg-red-650 tracking-widest text-[9px] font-bold px-2.5 py-1 w-fit rounded-full mx-auto mt-2 leading-none">⚡ ÚLTIMAS UNIDADES! VÁLIDO APENAS HOJE</span>
            </div>

            <div className="p-3 flex items-center justify-between bg-zinc-100 text-[11px] border-t">
              <span className="font-semibold text-neutral-800">magazine-luiza-especial-hoje.com</span>
              <span className="bg-blue-650 text-white font-bold px-3 py-1.5 rounded-sm uppercase tracking-wider text-[9px]">Comprar Agora</span>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs text-left">
            <strong>⚠️ O que ocorreu na verdade:</strong>
            <p className="mt-1">
              O perfil era falso (o oficial da Magazine Luiza é apenas <code>@magazineluiza</code> e possui selo azul de conta verificada). Fernanda clicou e foi levada para o site <code>www.magalu-ofertas-especiais.com</code>, que era clonado. Ela digitou CPF, dados de envio e número do cartão de crédito. Ela perdeu o dinheiro e seus dados foram roubados.
            </p>
          </div>
        </div>
      </div>

      {/* Sinais e Validação */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sinais */}
        <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant text-xs flex flex-col gap-2">
          <h5 className="font-display font-black text-sm text-red-650 flex items-center gap-1">
            <AlertTriangle className="w-4 h-4" />
            SINAIS DE ALERTA CLAROS:
          </h5>
          <p><strong>❌ Preço Absurdo:</strong> Smart TV 55" lícita de R$ 3.299 ofertada por R$ 899 é irreal.</p>
          <p><strong>❌ Perfil Sem Verificação:</strong> Perfil @magazineluiza.ofertas.especiais não possui o carimbo oficial azul verificado.</p>
          <p><strong>❌ Gatilhos de Pânico e Pressão:</strong> Palavras como "Últimas vagas", "só hoje", "últimas unidades" abundam nestes golpes.</p>
          <p><strong>❌ URL Alterada:</strong> Link diferente do oficial (magazineluiza.com.br).</p>
        </div>

        {/* Como Validar */}
        <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs flex flex-col gap-2">
          <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            COMO VALIDAR A VERACIDADE:
          </h5>
          <p><strong>🔍 Verifique o Perfil:</strong> Confira data de criação, histórico de publicações, comentários, número de seguidores versus engajamento e se há selo de verificação.</p>
          <p><strong>🌐 Vá direto à Fonte:</strong> Prefira digitar o endereço no navegador ou usar o site/app oficial. Se clicar, confira a URL completa e evite links encurtados ou com variações de letras.</p>
          <p><strong>💡 Regra Mental Básica:</strong> Se o preço é bom demais para ser verdade, desconfie na hora.</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 5: RASPADINHA PIX
   ============================================================================ */
interface ChapterFivePhishingProps {
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterFivePhishing: React.FC<ChapterFivePhishingProps> = ({
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div id="phishing_chapter5_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Gift className="w-5 h-5 text-primary" />
          A Fraude da Raspadinha Pix
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Uma suposta campanha do Mercado Livre que promete prêmios via Pix viralizou em correntes de WhatsApp. A promoção convida usuários a clicarem em um link que direciona para uma "raspadinha online". Após clicar na raspadinha, consumidores são levados a informarem dados pessoais. Trata-se de um golpe completo! Este modelo da "raspadinha" já foi catalogado em boatos anteriores envolvendo a Coca-Cola e a Caixa Econômica Federal. O próprio Mercado Livre é alvo frequente de golpistas, com variações que prometem prêmios por meio de roletas ou giros premiados.
        </p>

        <div className="mt-4 p-4 bg-amber-500/5 border border-amber-200/50 rounded-xl text-xs">
          <p className="font-bold text-amber-700 font-display block mb-1">⚙️ PASSO A PASSO DA MECÂNICA:</p>
          Os usuários têm que responder a três perguntas rápidas e girar uma roleta (ou raspar a tela) para saber a quantia fictícia a ser recebida. Tanto as perguntas como a roleta são etapas frequentemente utilizadas em golpes, como formas de envolver o usuário em uma dinâmica de fachada. Finalmente, para obter o prêmio, é preciso informar nome completo, CPF e chave Pix.
        </div>
      </div>

      {/* Simulação WhatsApp */}
      <div className="flex flex-col gap-5 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-2xs">
        <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50 text-xs text-on-surface-variant font-sans">
          <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">SIMULAÇÃO 5.1</span>
          <span>Dona Teresa recebe uma mensagem encaminhada no grupo familiar:</span>
        </div>

        <div className="flex flex-col gap-3 max-w-md mx-auto w-full bg-[#E5DDD5] dark:bg-zinc-950 p-4 rounded-2xl border border-outline-variant/60 shadow-inner">
          {/* Chat Bubble forward */}
          <div className="bg-emerald-100 dark:bg-emerald-950 text-xs p-3 rounded-2xl shadow-xs text-left relative max-w-[85%] self-start text-neutral-850 dark:text-neutral-200">
            <span className="text-[10px] text-red-650 block font-bold mb-1">↪️ Encaminhada com frequência</span>
            <p className="font-bold text-green-800 text-[10px]">Tia Marlene:</p>
            <p className="leading-snug mt-0.5">
              "Gente!! O Mercado Livre tá dando presente de aniversário! É só raspar e ganhar Pix na hora! Eu já ganhei R$ 500!! 🎉🎁"
            </p>
            <p className="mt-1 underline text-blue-800 break-all font-mono font-semibold">
              www.mercadolivre-presente-aniversario.com/raspar
            </p>
            <p className="text-[10px] text-neutral-600 mt-1 font-semibold">"Tem que compartilhar com 5 grupos pra liberar o dinheiro!"</p>
            <div className="text-[8px] text-gray-500 text-right mt-1 font-mono">10:33</div>
          </div>

          {/* Fake interface display on Teresa click */}
          <div className="bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl p-3 text-xs mt-3">
            <p className="text-[10px] font-bold text-gray-400 mb-2 border-b pb-1 uppercase tracking-wider font-mono">🌐 Site clonado (mercadolivre-presente-aniversario.com)</p>
            <div className="flex flex-col gap-2">
              <p className="font-bold text-yellow-650">🎂 Mercado Livre — Presente de Aniversário!</p>
              <p className="text-[11px] text-neutral-600 font-sans leading-snug">Responda a 3 perguntas e ganhe na hora:</p>
              
              <div className="p-2 border rounded bg-slate-50 text-[10px] flex flex-col gap-1">
                <span className="font-bold">Pergunta 1: Como você avalia o Mercado Livre?</span>
                <span>a) Excelente ⭐  b) Boa  c) Regular</span>
              </div>

              <div className="border border-yellow-300 bg-yellow-50 p-2 rounded text-center">
                <span className="font-bold text-yellow-800 block text-[11px]">🎰 RASPADINHA DISPONÍVEL!</span>
                <p className="text-[12px] font-black text-red-650 mt-1">🎉 PARABÉNS! VOCÊ GANHOU R$ 500!</p>
                <div className="flex flex-col gap-1 text-[10px] mt-2 text-left">
                  <span>Nome Completo: _____________</span>
                  <span>Chave Pix (CPF ou Celular): _____________</span>
                  <p className="text-red-750 font-bold mt-1">⚠️ Para liberar seu Pix, compartilhe com 5 grupos do WhatsApp primeiro!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300 p-3 rounded-xl border border-red-200/50 text-xs text-left">
            <strong>⚠️ O que ocorreu na verdade:</strong>
            <p className="mt-1">
              O objetivo final é o roubo de dados pessoais como CPF e chave Pix para aplicar novos golpes direcionados lícitos ou ilícitos futuros. Em alguns casos, o site pode induzir o download de arquivos maliciosos ou exigir pagamentos de "taxas de liberação". Na página de promoções oficiais do Mercado Livre, não existia nenhuma promoção ativa parecida. A empresa confirmou que todas as promoções reais acontecem estritamente por suas plataformas autenticadas.
            </p>
          </div>
        </div>
      </div>

      {/* Sinais e Como Se Proteger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sinais */}
        <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant text-xs flex flex-col gap-2">
          <h5 className="font-display font-black text-sm text-red-650 flex items-center gap-1">
            <AlertTriangle className="w-4 h-4" />
            🔴 DETECTE OS SINAIS DE ALERTA:
          </h5>
          <p><strong>❌ Endereço Falso:</strong> URL <code>mercadolivre-presente-aniversario.com</code> não é o oficial <code>mercadolivre.com.br</code>.</p>
          <p><strong>❌ Data de Aniversário Incoerente:</strong> O Mercado Livre foi fundado em <strong>agosto de 1999</strong>, o que significa que seu aniversário oficial é fixado estritamente no segundo semestre do ano. Promoções festivas fora de época são farsa.</p>
          <p><strong>❌ Viralização Obrigatória:</strong> Obrigar a "compartilhar com 5 amigos ou grupos" é tática consagrada para propagar o golpe.</p>
          <p><strong>❌ Ganho Fácil Inexplicável:</strong> Ganhar R$ 500 em poucos segundos apenas raspando uma tela sem qualquer contrapartida comercial é impossível.</p>
        </div>

        {/* REGRA DE OURO */}
        <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs flex flex-col gap-1.5 justify-center">
          <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 mb-1 animate-pulse">
            <Shield className="w-4 h-4 text-emerald-600" />
            🛡️ REGRA DE OURO INABALÁVEL:
          </h5>
          <p className="font-semibold text-emerald-900 leading-snug">"Nenhuma empresa de grande porte ou banco dará dinheiro de graça apenas para você clicar, responder a perguntas bobas e compartilhar com seus parentes."</p>
          <p className="text-on-surface-variant font-medium mt-1 font-sans">O Mercado Livre não realiza campanhas de sorteios por correntes de WhatsApp e não solicita senhas, códigos de verificação ou informações por WhatsApp, SMS ou e-mail.</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 6: SITES CLONADOS
   ============================================================================ */
export const ChapterSixPhishing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bank' | 'gov'>('bank');

  return (
    <div id="phishing_chapter6_root" className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <div className="flex items-center gap-2.5 mb-3">
          <Globe className="w-6 h-6 text-primary" />
          <h3 className="font-display font-bold text-lg text-primary">
            Sites Clonados: A Ilusão Perfeita
          </h3>
        </div>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Sites clonados são páginas que copiam perfeitamente o visual de sites conhecidos (bancos, lojas, órgãos do governo) para roubar seus dados ou seu dinheiro. O golpe começa com a criação de uma página idêntica a um site confiável. Os golpistas copiam o visual, o logotipo, as cores e até o layout do endereço verdadeiro, o que confunde o usuário e induz à crença de fidedignidade.
        </p>
        
        {/* URLs Efêmeras em 2026 */}
        <div className="mt-4 p-4.5 bg-red-500/5 border border-red-200/50 rounded-xl text-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <Clock className="w-4 h-4 text-red-650" />
            <span className="font-bold text-red-655 font-display uppercase tracking-wide">⚠️ O FENÔMENO DAS URLs EFÊMERAS (CENÁRIO 2026)</span>
          </div>
          <p className="text-on-surface-variant leading-relaxed">
            Em 2026, os sites clonados atingiram um novo nível tecnológico e dinâmico. 
            Cerca de <strong className="text-red-750 font-bold">80% das URLs maliciosas</strong> voltadas ao público brasileiro são classificados como <strong>"efêmeras"</strong> — durando <strong>menos de 2 horas online</strong>. Esse tempo é suficiente para disparar de forma automatizada milhares de mensagens via bots e capturar centenas de vítimas antes que os sistemas de segurança da marca possam derrubar o endereço falso.
          </p>
        </div>
      </div>

      {/* Casos Reais 2026 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4.5 bg-amber-500/5 border border-amber-200/65 rounded-xl text-xs flex flex-col gap-1.5 font-sans">
          <span className="font-display font-black text-amber-850 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5 mb-1 text-xs">
            <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
            Caso Real 1: Falso Imposto de Renda
          </span>
          <p className="text-on-surface-variant leading-relaxed">
            Durante o período de envio da declaração de ajuste anual do <strong>Imposto de Renda (IR 2026)</strong>, contribuintes brasileiros foram maciçamente alvo de criminosos digitais. Um levantamento técnico conjunto identificou a criação de ao menos <strong>61 páginas fraudulentas</strong> somente em março, todas estruturadas para simular serviços de login e consulta relacionados ao IR e capturar dados confidenciais dos usuários.
          </p>
        </div>

        <div className="p-4.5 bg-rose-500/5 border border-rose-200/65 rounded-xl text-xs flex flex-col gap-1.5 font-sans">
          <span className="font-display font-black text-rose-855 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5 mb-1 text-xs">
            <span className="w-2 h-2 bg-rose-505 rounded-full"></span>
            Caso Real 2: Golpe do IPVA Falso
          </span>
          <p className="text-on-surface-variant leading-relaxed">
            O golpe do <strong>IPVA em 2026</strong> se vale de sites clonados da Secretaria de Estado de Fazenda (Sefaz) e do Departamento de Trânsito (Detran) para desviar pagamentos de impostos em <strong>cinco estados brasileiros</strong>. Os criminosos oferecem falsos descontos em guias falsificadas com chaves Pix de laranjas.
          </p>
        </div>
      </div>

      {/* COMPARAÇÃO VISUAL LADO A LADO */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Comparação Visual</span>
          <h4 className="font-display font-black text-base text-on-surface uppercase">🔍 SITE REAL vs. SITE FALSO (Lado a Lado)</h4>
          <p className="text-xs text-on-surface-variant">Confira as sutilezas cruciais que separam plataformas idôneas de páginas fraudulentas:</p>
        </div>

        {/* Comparison Selection Tabs */}
        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-xs font-display">
          <button
            onClick={() => setActiveTab('bank')}
            className={`flex-1 py-2 px-3 text-center font-bold rounded-lg cursor-pointer transition-all ${activeTab === 'bank' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🏦 Exemplo A: Site de Banco
          </button>
          <button
            onClick={() => setActiveTab('gov')}
            className={`flex-1 py-2 px-3 text-center font-bold rounded-lg cursor-pointer transition-all ${activeTab === 'gov' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🏛️ Exemplo B: Site Governamental
          </button>
        </div>

        {/* Tab Panel */}
        <div className="border border-outline-variant rounded-xl overflow-hidden shadow-xs bg-white dark:bg-neutral-900 text-xs text-left">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-stone-55 border-b border-outline-variant">
                <th className="p-3 text-left font-bold text-on-surface-variant w-1/4">Elemento de Verificação</th>
                <th className="p-3 text-left font-bold text-emerald-800 dark:text-emerald-450 w-3/8 bg-emerald-500/5">SITE REAL ✅</th>
                <th className="p-3 text-left font-bold text-red-800 dark:text-red-400 w-3/8 bg-red-500/5">SITE FALSO ❌</th>
              </tr>
            </thead>
            <tbody>
              {activeTab === 'bank' ? (
                <>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Endereço</td>
                    <td className="p-3 bg-emerald-500/[0.02] font-mono font-medium text-emerald-950">www.bb.com.br</td>
                    <td className="p-3 bg-red-500/[0.02] font-mono text-red-900">www.bb-seguranca-atendimento.com</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Domínio</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955"><strong>.com.br</strong> (registro nacional oficial verificado)</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900"><strong>.com</strong>, .net, .xyz, .top, .click (internacionais baratos)</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Logotipo</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Nítido, perfeito, escala correta de vetores corporativos</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Pode estar pixelado, levemente deformado ou desatualizado</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Menus de Navegação</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Todos os links funcionais e íntegros, levando a páginas internas</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Muitos links inativos, circulares (recarregam a página) ou quebrados</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Formulários de Login</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Pede apenas o essencial (agência e conta); as senhas vêm depois</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Pede dados excessivos simultâneos (senha + CVV + token tudo junto)</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Rodapé</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">CNPJ válido, endereço completo, links de SAC, Ouvidoria</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Dados ausentes, vagos, genéricos ou CNPJ inexistente</td>
                  </tr>
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Selos de Segurança</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Selos clicáveis que levam aos certificadores de terceiros</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Selos meramente falsos (imagens estáticas que não abrem nada)</td>
                  </tr>
                </>
              ) : (
                <>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Endereço</td>
                    <td className="p-3 bg-emerald-500/[0.02] font-mono font-medium text-emerald-955">www.gov.br/receitafederal</td>
                    <td className="p-3 bg-red-500/[0.02] font-mono text-red-900">www.receita-federal-consulta.com</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Domínio</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955 font-mono"><strong>.gov.br</strong> (restrigido exclusivamente a órgãos públicos)</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">.com, .org, .net, .xyz (qualquer civil pode registrar)</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Visual / Identidade</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Padronizado sob o padrão de design nacional do Gov.br</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-900">Imitação amadora ou colada com CSS público, cores descompensadas</td>
                  </tr>
                  <tr className="border-b border-outline-variant/60 hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Cobranças Pix</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Chaves Pix oficiais, lícitas, vinculadas ao Tesouro Nacional (CNPJ)</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-950">Chaves Pix de CPFs de pessoas físicas de laranjas ou contas laranjas</td>
                  </tr>
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-semibold text-on-surface">Apelo Psicológico</td>
                    <td className="p-3 bg-emerald-500/[0.02] text-emerald-955">Formal, institucional, com prazos regulares em calendário oficial</td>
                    <td className="p-3 bg-red-500/[0.02] text-red-950 font-medium">Urgência drástica, mensagens alarmantes de bloqueios em 24h</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
          <div className="bg-amber-500/[0.06] p-3 text-stone-850 dark:text-stone-300 flex items-start gap-2 border-t border-outline-variant font-medium">
            <AlertCircle className="w-4.5 h-4.5 text-amber-700 shrink-0 mt-0.5" />
            <p>
              <strong>🚨 RECONHEÇA O GATILHO COMPLEMENTAR:</strong> Páginas falsas utilizam endereços que não pertencem ao domínio <strong>gov.br</strong>, e esse é o principal indicador de fraude para serviços públicos. Além disso, as mensagens de aproximação vêm munidas de urgência explícita.
            </p>
          </div>
        </div>
      </div>

      {/* CONVERSA SIMULADA 6.1 */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Conversa Simulada 6.1</span>
          <h4 className="font-display font-black text-sm text-on-surface">🔹 LOJA CLONADA NO GOOGLE (Caso Paulo)</h4>
          <p className="text-xs text-on-surface-variant font-medium">Contexto: Paulo pesquisa no buscador Google "geladeira Brastemp barata" e clica no primeiro resultado patrocinado que surge no topo:</p>
        </div>

        {/* Browser Mockup */}
        <div className="border border-outline-variant rounded-2xl overflow-hidden bg-stone-50 dark:bg-zinc-950 p-4 max-w-lg mx-auto w-full shadow-md">
          {/* Google Search Result Mockup */}
          <div className="bg-white dark:bg-neutral-900 border border-outline-variant/60 p-4 rounded-xl shadow-2xs font-sans text-xs">
            <span className="text-gray-400 font-mono text-[9px] block mb-1">🔍 Google Search — Patrocinado</span>
            <div className="flex items-center gap-1.5 mb-1 text-gray-500">
              <span className="font-bold border border-gray-400 px-1 py-[1px] rounded-[3px] text-[8px] tracking-wide uppercase">Anúncio</span>
              <span className="font-medium text-[10px]">Magazine Luíza — Mega Promoção Geladeiras</span>
            </div>
            <a className="text-blue-750 dark:text-blue-405 font-medium text-sm block leading-snug hover:underline" href="#">
              Geladeira Brastemp Frost Free — De R$ 4.500 por R$ 1.899! Frete Grátis. Estoque Limitado!
            </a>
            <span className="text-emerald-700 block font-mono text-[10px] mt-0.5">www.magalu-eletro-promocao.com</span>
          </div>

          <div className="text-center my-3 text-[11px] font-sans text-gray-400">
            <span>(Paulo clica no anúncio. Surge uma página idêntica à do Magazine Luiza)</span>
          </div>

          {/* Fake Store Interface */}
          <div className="border border-outline-variant/50 rounded-xl bg-white dark:bg-neutral-900 overflow-hidden font-sans text-xs shadow-2xs">
            <div className="bg-primary p-3 text-white font-bold flex items-center justify-between">
              <span>Magazine Luiza 🛒</span>
              <span className="text-[10px] font-mono">www.magalu-eletro-promocao.com</span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="bg-zinc-100 dark:bg-zinc-805 p-2 text-center rounded-lg">
                <p className="font-extrabold text-[13px] text-red-655">OFERTA IMPERDÍVEL: R$ 1.899</p>
                <p className="text-[10px] text-neutral-500">Preço normal: R$ 4.500 (Desconto de 58%)</p>
              </div>
              <p className="font-bold text-center mt-1">Geladeira Brastemp Frost Free 375L - Inox</p>
              
              {/* Checkout */}
              <div className="mt-2 border-t pt-2.5 flex flex-col gap-2">
                <span className="font-bold text-[10px] uppercase text-neutral-500">Métodos de Pagamento:</span>
                <div className="p-3.5 border border-yellow-200 bg-yellow-50 rounded-lg flex flex-col gap-1.5">
                  <p className="font-bold text-yellow-805">⚠️ PROMOÇÃO EXCLUSIVA COMPENSADA VIA PIX/BOLETO</p>
                  <p className="text-[10px] text-yellow-955">Apenas Pix e boleto garantem o frete grátis e liberação da unidade de escoamento. (Sem opção de cartão de crédito no momento)</p>
                </div>

                <button className="bg-green-650 hover:bg-green-700 text-white font-bold py-2.5 rounded-lg text-center font-display cursor-pointer mt-1">
                  PAGAR R$ 1.899 VIA PIX AGORA
                </button>
              </div>
            </div>
          </div>

          <div className="my-3 flex flex-col gap-1 text-[11px] text-neutral-800 dark:text-neutral-300">
            <p className="italic">1. Paulo faz o pagamento via Pix de R$ 1.899.</p>
            <p className="italic font-semibold text-red-655">2. Três dias depois: Nenhuma entrega é feita. O site original saiu do ar. O Magazine Luiza nunca soube dessa "promoção".</p>
          </div>

          {/* O que aconteceu */}
          <div className="bg-red-50 dark:bg-red-955/20 text-red-900 dark:text-red-300 p-3.5 rounded-xl border border-red-200/50 text-xs">
            <h5 className="font-display font-black text-red-655 mb-1 flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              ⚙️ ENGENHARIA DO GOLPE: PROXY MALICIOSO
            </h5>
            <p className="leading-relaxed">
              Muitos sites falsos avançados operam como um <strong>Proxy Malicioso</strong>. Quando você preenche seus dados na loja clonada (nome, CPF, senha, etc.), ela os retransmite em tempo real ao site real no background, simulando a navegação. Porém, no derradeiro instante de faturamento da compra, o sistema substitui o destinatário real do pagamento ou gera chaves Pix com beneficiários fraudulentos. Você acha que está comprando legalmente, mas está pagando o criminoso.
            </p>
          </div>
        </div>
      </div>

      {/* SINAIS DE ALERTA E COMO SE PROTEGER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
        <div className="p-4 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-outline-variant text-xs flex flex-col gap-3">
          <h5 className="font-display font-black text-sm text-red-655 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-red-655" />
            🔴 SINAIS DE FRAUDE CRUCIAL (CASO PAULO):
          </h5>
          <ul className="flex flex-col gap-2 pl-1 text-[11px] list-disc leading-relaxed justify-start text-left">
            <li>
              <strong>❌ Sinal 1: Endereço Deturpado</strong> — era <code>magalu-eletro-promocao.com</code> em vez do oficial e legítimo <code>magazineluiza.com.br</code>.
            </li>
            <li>
              <strong>❌ Sinal 2: Preço Sobrenatural</strong> — desconto bizarro de 58% abaixo do valor praticado em mercado.
            </li>
            <li>
              <strong>❌ Sinal 3: Monopólio de Meio de Pagamento</strong> — aceitação estrita de Pix e boleto. Eles barram deliberadamente o cartão de crédito porque o cartão de crédito permite contestação/estorno financeiro junto ao emissor bancário.
            </li>
            <li>
              <strong>❌ Sinal 4: Canal Patrocinado</strong> — o link apareceu como "Patrocinado" no buscador. Criminosos pay ads para figurar no topo das buscas rápidas dos usuários.
            </li>
          </ul>
        </div>

        <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs flex flex-col gap-3">
          <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-455 flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-600" />
            ✅ DIRETRIZES DE ESCUDO CONTRA LOJAS FALSAS:
          </h5>
          <ul className="flex flex-col gap-2 pl-1 text-[11px] list-disc leading-relaxed justify-start text-left">
            <li>
              <strong>🌐 Autonomia na URL</strong> — Digite você mesmo o endereço lícito do e-commerce diretamente na barra do navegador. Evite atalhos de buscadores ou links fáceis.
            </li>
            <li>
              <strong>🔍 Auditoria Rápida</strong> — Procure incongruências ortográficas na URL. Consulte o CNPJ constante no rodapé através de bases oficiais da Receita Federal e averigue o histórico da empresa no portal Reclame Aqui.
            </li>
            <li>
              <strong>💰 Desconfiança Sistemática</strong> — Negue ofertas milagrosas que parecem fora de qualquer bom senso inflacionário.
            </li>
            <li>
              <strong>💳 Priorize Cartões Virtuais</strong> — Prefira utilizar cartões virtuais dinâmicos para compras virtuais secundárias pelo teor de proteção jurídica e facilidade de estorno de saldo.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 7: COMO CONFERIR SE UM LINK (URL) É SEGURO
   ============================================================================ */
export const ChapterSevenPhishing: React.FC = () => {
  // Interactive mini-game quiz state
  const [currentRound, setCurrentRound] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | null>(null);
  const [score, setScore] = useState<number>(0);
  const [roundCompleted, setRoundCompleted] = useState<boolean>(false);

  // Micro-game scenarios
  const rounds = [
    {
      id: 1,
      title: 'Desafio 1: Banco digital',
      linkA: 'www.nubank.com.br',
      linkB: 'www.nubank-seguranca.com',
      correct: 'A',
      explanation: 'Excelente! www.nubank.com.br is the official site in Brazil (.com.br). The domain "nubank-seguranca.com" uses deceptive extra words created by scammers to phish your credentials.'
    },
    {
      id: 2,
      title: 'Desafio 2: Receita Federal',
      linkA: 'www.gov.br/receitafederal',
      linkB: 'www.receita-federal-cpf.com',
      correct: 'A',
      explanation: 'Sensational! Government sites in Brazil always end in the strict domain ".gov.br". Generic domains like ".com" do not belong to official government agencies.'
    },
    {
      id: 3,
      title: 'Desafio 3: Banco do Brasil',
      linkA: 'www.bb.com.br/seguranca',
      linkB: 'www.bancodobrasil-atendimento.net',
      correct: 'A',
      explanation: 'Soberb! Banco do Brasil uses the registered shortcut bb.com.br. The address "bancodobrasil-atendimento.net" has a strange .net suffix and exaggerated hyphens to divert login details.'
    },
    {
      id: 4,
      title: 'Desafio 4: Entrega dos Correios',
      linkA: 'www.correios.com.br',
      linkB: 'www.correios-rastreio-entrega.com',
      correct: 'A',
      explanation: 'Perfect! Correios answers entirely for the original domain correios.com.br. Parallel hyphened sites like "correios-rastreio" are built maliciously.'
    },
    {
      id: 5,
      title: 'Desafio 5: Loja de Varejo',
      linkA: 'www.magazineluiza.com.br',
      linkB: 'www.magalu-ofertas-hoje.xyz',
      correct: 'A',
      explanation: 'Spectacular! Magazine Luiza operates under magazineluiza.com.br. The suffix ".xyz" represents a cheap domain heavily loved by cybercriminals due to its negligible activation cost.'
    }
  ];

  const handleOptionClick = (option: 'A' | 'B') => {
    if (roundCompleted) return;
    setSelectedOption(option);
    setRoundCompleted(true);
    if (option === rounds[currentRound].correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextRound = () => {
    setSelectedOption(null);
    setRoundCompleted(false);
    if (currentRound < rounds.length - 1) {
      setCurrentRound(prev => prev + 1);
    } else {
      // restart the quiz
      setCurrentRound(0);
      setScore(0);
    }
  };

  const currentRoundData = rounds[currentRound];

  return (
    <div id="phishing_chapter7_root" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* O que é uma URL */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant text-xs">
        <div className="flex items-center gap-2 mb-2">
          <Search className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-base text-primary">
            Desmistificando a URL: O Endereço do Site
          </h3>
        </div>
        <p className="text-on-surface-variant leading-relaxed">
          <strong>URL</strong> (Uniform Resource Locator) é o endereço exclusivo de um site que aparece na barra superior do seu navegador. Toda URL é hierarquicamente fatiável para verificação. Por exemplo:
        </p>
        <p className="text-on-surface-variant font-mono mt-1 font-bold animate-pulse">https://www.mercadolivre.com.br/ofertas</p>
      </div>

      {/* INFOGRÁFICO COLORIDO: ANATOMIA DE UMA URL */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-on-surface flex items-center gap-1.5 mb-1 text-primary">
          <Info className="w-4 h-4 text-primary" />
          🎨 INFOGRÁFICO: ANATOMIA DE UMA URL SEGURA
        </h4>
        
        {/* Visual blocks */}
        <div className="flex flex-wrap items-center gap-1 bg-stone-50 dark:bg-zinc-950 p-4 rounded-xl border border-outline-variant font-mono text-[10px] md:text-xs">
          <span className="bg-sky-100 dark:bg-sky-955 text-sky-850 dark:text-sky-300 font-bold px-2.5 py-1.5 rounded-lg border border-sky-300 transition-all hover:scale-105">
            https://
          </span>
          <span className="text-neutral-500 font-bold font-sans">→</span>
          <span className="bg-amber-100 dark:bg-amber-955 text-amber-850 dark:text-amber-300 font-bold px-2.5 py-1.5 rounded-lg border border-amber-300 transition-all hover:scale-105">
            www.
          </span>
          <span className="text-neutral-500 font-bold font-sans">→</span>
          <span className="bg-fuchsia-100 dark:bg-fuchsia-955 text-fuchsia-800 dark:text-fuchsia-300 font-bold px-2.5 py-1.5 rounded-lg border border-fuchsia-300 transition-all hover:scale-105">
            mercadolivre
          </span>
          <span className="text-neutral-500 font-bold font-sans">→</span>
          <span className="bg-emerald-100 dark:bg-emerald-955 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-1.5 rounded-lg border border-emerald-300 transition-all hover:scale-105">
            .com.br
          </span>
          <span className="text-neutral-500 font-bold font-sans">→</span>
          <span className="bg-purple-100 dark:bg-purple-955 text-purple-800 dark:text-purple-305 font-bold px-2.5 py-1.5 rounded-lg border border-purple-300 transition-all hover:scale-105">
            /ofertas
          </span>
        </div>

        {/* Labels legend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-[10px] mt-1 text-on-surface-variant font-sans">
          <div className="p-2 border border-sky-100 dark:border-sky-955/20 bg-sky-50 rounded-lg">
            <span className="font-bold text-sky-855 dark:text-sky-300 block mb-0.5">Protocolo</span>
            O protocolo de segurança (o <strong>"s"</strong> em https indica segurança de criptografia).
          </div>
          <div className="p-2 border border-amber-100 dark:border-amber-955/20 bg-amber-50 rounded-lg">
            <span className="font-bold text-amber-855 dark:text-amber-300 block mb-0.5">Prefixo</span>
            Prefixo clássico de navegação (muitos sites dispensam o "www.").
          </div>
          <div className="p-2 border border-fuchsia-100 dark:border-fuchsia-955/20 bg-fuchsia-50 rounded-lg">
            <span className="font-bold text-fuchsia-855 dark:text-fuchsia-300 block mb-0.5">Nome do Site</span>
            A marca ou nome principal registrado pela organização oficial.
          </div>
          <div className="p-2 border border-emerald-100 dark:border-emerald-955/20 bg-emerald-50 rounded-lg">
            <span className="font-bold text-emerald-855 dark:text-emerald-300 block mb-0.5">Domínio Oficial</span>
            O domínio principal indica tipo e país (.com.br = Brasil).
          </div>
          <div className="p-2 border border-purple-100 dark:border-purple-955/20 bg-purple-50 rounded-lg">
            <span className="font-bold text-purple-855 dark:text-purple-305 block mb-0.5">Caminho</span>
            A sub-página ou diretório acessado dentro do servidor principal.
          </div>
        </div>
      </div>

      {/* SINAIS DE URL FALSA */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-3 text-xs">
        <h4 className="font-display font-black text-sm text-red-655 flex items-center gap-1 text-red-655">
          <AlertOctagon className="w-4 h-4 text-red-655 shrink-0" />
          ⚡ SINAIS DE LINKS FRAUDULENTOS (ALERTA VERMELHO):
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] leading-relaxed">
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Letras trocadas ou duplicadas:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: mercadolivr3.com / Versão Real: mercadolivre.com.br</p>
          </div>
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Números que mimetizam letras:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: bradesc0.com / Versão Real: bradesco.com.br</p>
          </div>
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Palavras extras agregadas no miolo:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: nubank-seguranca.com / Versão Real: nubank.com.br</p>
          </div>
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Extensões internacionais baratas:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: magazineluiza.xyz / Versão Real: magazineluiza.com.br</p>
          </div>
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Acúmulo excessivo de hífens:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: correios-taxa-encomenda.com / Versão Real: correios.com.br</p>
          </div>
          <div className="p-3 bg-red-500/[0.02] border border-red-200/50 rounded-xl">
            <p className="font-bold text-red-750">❌ Subversão de sufixos de confiança:</p>
            <p className="text-gray-500 font-mono mt-0.5">Falso: banco-do-brasil.net / Versão Real: bb.com.br</p>
          </div>
        </div>
      </div>

      {/* REGRAS PRÁTICAS */}
      <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-200 text-xs flex flex-col gap-2">
        <h5 className="font-display font-black text-sm text-emerald-800 dark:text-emerald-455 flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-emerald-600" />
          🛡️ REGRAS PRÁTICAS INFALÍVEIS DE SEGURANÇA:
        </h5>
        <ul className="flex flex-col gap-1.5 pl-4 list-disc text-emerald-950 font-medium">
          <li>
            <strong>Estratégia Esquerda-Direita:</strong> Leia o endereço da direita para a esquerda. O verdadeiro domínio principal de fecho é o que define o lar do site (ex: <i>"nubank.com.br"</i>).
          </li>
          <li>
            <strong>Selo Estatal (.gov.br):</strong> Sites governamentais oficiais terminam irrestritamente em <code>.gov.br</code>. Se não contiver essa partícula exata, constitui embuste.
          </li>
          <li>
            <strong>Zona Fantasma TLD:</strong> Desconfie ativamente de domínios com terminações como <code>.xyz</code>, <code>.top</code>, <code>.click</code> ou <code>.online</code>. São comercializados por trocados e muito usados por cibercriminosos.
          </li>
          <li>
            <strong>Dúvida Rápida? Analise Grátis:</strong> Se estiver em dúvida, use ferramentas gratuitas de análise de links na web, tais como as disponibilizadas pela <strong>NordVPN</strong>, <strong>Bitdefender</strong> e o reputável <strong>VirusTotal</strong>.
          </li>
        </ul>
      </div>

      {/* EXERCÍCIO INTERATIVO (MICRO-GAME QUIZ) */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-slate-50 dark:bg-zinc-950 shadow-md flex flex-col gap-4 text-xs font-sans">
        <div className="flex flex-col gap-0.5 border-b pb-2">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Desafio e Prática</span>
          <h4 className="font-display font-black text-sm text-on-surface uppercase flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            🎮 EXERCÍCIO INTERATIVO: QUAL DESSES LINKS É O VERDADEIRO?
          </h4>
          <p className="text-on-surface-variant text-[11px]">Selecione a opção correta para testar seu olho clínico antifraude!</p>
        </div>

        {/* Challenge container */}
        <div className="bg-white dark:bg-neutral-900 border border-outline-variant/60 p-4.5 rounded-xl shadow-2xs flex flex-col gap-3.5 relative">
          <div className="flex justify-between items-center text-[10px] font-display font-black text-gray-400 font-sans animate-pulse">
            <span>{currentRoundData.title}</span>
            <span>{currentRound + 1} DE {rounds.length} DESAFIOS</span>
          </div>

          <p className="font-bold text-on-surface text-center font-display text-xs">Aponte o endereço verdadeiramente oficial:</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mt-1.5">
            <button
              onClick={() => handleOptionClick('A')}
              className={`p-3.5 border rounded-xl font-mono text-left cursor-pointer transition-all ${
                selectedOption === 'A'
                  ? currentRoundData.correct === 'A'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900'
                    : 'border-red-500 bg-red-500/10 text-red-900'
                  : roundCompleted && currentRoundData.correct === 'A'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900'
                    : 'border-outline-variant hover:border-primary hover:bg-primary/[0.02] text-on-surface'
              }`}
            >
              <div className="flex items-center gap-2 m-0 text-xs text-left font-sans">
                <span className="bg-stone-150 border px-1.5 py-0.5 rounded font-bold text-[9px]">LINK A</span>
                <span className="break-all font-mono">{currentRoundData.linkA}</span>
              </div>
            </button>

            <button
              onClick={() => handleOptionClick('B')}
              className={`p-3.5 border rounded-xl font-mono text-left cursor-pointer transition-all ${
                selectedOption === 'B'
                  ? currentRoundData.correct === 'B'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900'
                    : 'border-red-500 bg-red-500/10 text-red-900'
                  : roundCompleted && currentRoundData.correct === 'B'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-950'
                    : 'border-outline-variant hover:border-primary hover:bg-primary/[0.02] text-on-surface'
              }`}
            >
              <div className="flex items-center gap-2 m-0 text-xs text-left font-sans">
                <span className="bg-stone-150 border px-1.5 py-0.5 rounded font-bold text-[9px]">LINK B</span>
                <span className="break-all font-mono">{currentRoundData.linkB}</span>
              </div>
            </button>
          </div>

          {/* Correct / Incorrect Reveal Panel */}
          {roundCompleted && (
            <div className={`p-4 rounded-xl border text-[11px] leading-relaxed transition-all mt-2.5 ${
              selectedOption === currentRoundData.correct 
                ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-955/20 text-emerald-950'
                : 'border-rose-300 bg-rose-50 dark:bg-rose-955/20 text-rose-955'
            }`}>
              <div className="flex items-center gap-1.5 font-bold mb-1 font-display uppercase tracking-wide">
                {selectedOption === currentRoundData.correct ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    RESPOSTA CORRETA!
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-red-655" />
                    ALERTA DE SEGURANÇA: DETECTADO LINK FRAUDULENTO!
                  </>
                )}
              </div>
              <p>{currentRoundData.explanation}</p>
            </div>
          )}

          {/* Actions panel */}
          {roundCompleted && (
            <button
              onClick={handleNextRound}
              className="bg-primary hover:bg-primary/90 text-white font-bold font-display px-5 py-2.5 rounded-lg text-center cursor-pointer flex items-center justify-center gap-1.5 self-center mt-3 text-xs font-sans"
            >
              <span>{currentRound < rounds.length - 1 ? 'Ir Próximo Desafio' : 'Reiniciar Exercício Completo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Progress dashboard bar */}
        <div className="flex justify-between items-center p-3 bg-white dark:bg-neutral-900 border border-outline-variant/60 rounded-xl">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-bold text-gray-500 font-sans">Sua Pontuação:</span>
            <span className="font-mono font-black text-primary text-xs">{score * 20} / 100 PTS</span>
          </div>
          <div className="w-1/3 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-primary h-2 transition-all duration-300" 
              style={{ width: `${(score / rounds.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 8: COMO VERIFICAR O CADEADO DO NAVEGADOR
   ============================================================================ */
export const ChapterEightPhishing: React.FC = () => {
  const [activeDevice, setActiveDevice] = useState<'mobile' | 'desktop'>('mobile');

  return (
    <div id="phishing_chapter8_root" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* O que é o cadeado */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant text-xs">
        <div className="flex items-center gap-2.5 mb-2">
          <Lock className="w-5.5 h-5.5 text-primary" />
          <h3 className="font-display font-bold text-base text-primary">
            O Cadeado do Navegador: O Maior Mito Desfeito
          </h3>
        </div>
        <p className="text-on-surface-variant leading-relaxed">
          O sinal mais visível da proteção SSL/TLS é o famoso <strong>símbolo do cadeado 🔒</strong> na barra de endereços do seu navegador. O ícone atesta tecnicamente que o site possui um certificado de criptografia ativo e que a conexão de dados trafegados está segura.
        </p>

        {/* CRITICAL WARNING */}
        <div className="mt-4 p-4.5 bg-red-500/[0.06] border border-red-200 hover:border-red-400 rounded-xl transition-all">
          <h5 className="font-display font-black text-red-755 text-xs uppercase tracking-wide flex items-center gap-1.5 mb-1.5">
            <AlertOctagon className="w-5 h-5 text-red-655 shrink-0" />
            ⚠️ AVISO VITAL: O CADEADO NÃO GARANTE QUE O SITE É VERDADEIRO!
          </h5>
          <p className="text-red-955 font-medium">
            Este é um dos maiores mitos de informática espalhados pela web, e as quadrilhas adoram que você continue caindo nele. O certificado SSL garante apenas que a comunicação entre o seu celular e o servidor está blindada contra interceptações no caminho físico. 
            <strong> Ele NÃO atesta que o destinatário final do site é idôneo.</strong>
          </p>
          <p className="text-red-900 mt-2">
            Qualquer cibercriminoso pode registrar uma página fraudulenta em 5 minutos (ex: <code>www.receita-federal-importa.online</code>), ativar um certificado de segurança criptografado gratuito (como os providos pela Let's Encrypt) e obter no seu navegador o cobiçado cadeado verde/cinza com protocolo HTTPS. 
            <i> Nesse caso, você estará enviando suas senhas e dados confidenciais de forma extremamente segura... direto para a quadrilha de hackers!</i>
          </p>
        </div>
      </div>

      {/* COMPARATIVO DE GARANTIA DO CADEADO (INFOGRÁFICO) */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-4 text-xs">
        <h4 className="font-display font-black text-sm text-on-surface text-primary uppercase">
          🔒 TABELA DE ESCUDO: VISÃO ANALÍTICA DO CERTIFICADO
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-500/[0.03] border border-emerald-300 rounded-xl">
            <h5 className="font-display font-black text-emerald-800 dark:text-emerald-455 flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              O QUE O CADEADO GARANTE REALMENTE:
            </h5>
            <ul className="flex flex-col gap-2 pl-3 list-disc text-emerald-955 leading-relaxed font-sans">
              <li>A conexão é criptografada e embaralhada da ponta ao seu destino.</li>
              <li>Nenhum provedor ou hacker pode interceptar os dados no cabo no caminho.</li>
              <li>O site usa protocolo moderno HTTPS de trânsito cifrado.</li>
            </ul>
          </div>

          <div className="p-4 bg-red-500/[0.03] border border-red-300 rounded-xl">
            <h5 className="font-display font-black text-red-800 dark:text-red-400 flex items-center gap-1.5 mb-2">
              <XCircle className="w-4 h-4 text-red-655" />
              O QUE O CADEADO NÃO GARANTE NUNCA:
            </h5>
            <ul className="flex flex-col gap-2 pl-3 list-disc text-red-955 leading-relaxed font-sans">
              <li>Que o site pertence ao banco oficial legítimo.</li>
              <li>Que o dono do domínio é uma pessoa confiável.</li>
              <li>Que as ofertas de varejo ali exibidas são verdadeiras.</li>
            </ul>
          </div>
        </div>

        {/* Analogy box */}
        <div className="p-4 bg-amber-500/[0.04] rounded-xl border border-amber-200 flex items-start gap-3 mt-1 text-on-surface">
          <div className="bg-amber-100 dark:bg-amber-950 text-amber-800 px-2 py-1.5 rounded-lg font-mono text-[14px] font-black shrink-0">💡</div>
          <div>
            <span className="font-display font-extrabold text-amber-855 dark:text-amber-300 block mb-1 uppercase tracking-wide">ANALOGIA DE OURO DO ANALISTA:</span>
            <p className="leading-relaxed text-[11px] text-neutral-800 dark:text-neutral-300 font-sans">
              "É exatamente como trancar robustamente por chave a porta de uma residência que não te pertence. A fechadura funciona de forma perfeita — mas quem está lá dentro esperando você entrar é o ladrão."
            </p>
          </div>
        </div>
      </div>

      {/* COMO VERIFICAR PASSO A PASSO (TABS MOBILE VS DESKTOP) */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Guia Passo a Passo</span>
          <h4 className="font-display font-black text-sm text-on-surface uppercase font-sans">🌐 COMO VERIFICAR O CADEADO PASSO A PASSO</h4>
          <p className="text-xs text-on-surface-variant font-medium">Selecione o seu ambiente de navegação para aprender a detalhar o certificado SSL/TLS:</p>
        </div>

        {/* Tab selector */}
        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-xs font-display">
          <button
            onClick={() => setActiveDevice('mobile')}
            className={`flex-1 py-2 px-3 text-center font-bold rounded-lg cursor-pointer transition-all ${activeDevice === 'mobile' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            📱 No Celular (ex: Chrome no Android/iOS)
          </button>
          <button
            onClick={() => setActiveDevice('desktop')}
            className={`flex-1 py-2 px-3 text-center font-bold rounded-lg cursor-pointer transition-all ${activeDevice === 'desktop' ? 'bg-primary text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            💻 No Computador (Desktop)
          </button>
        </div>

        {/* Step panel container */}
        <div className="p-5 border border-outline-variant rounded-xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-4 text-xs font-sans">
          {activeDevice === 'mobile' ? (
            <div className="flex flex-col gap-3.5 leading-relaxed text-left">
              <p className="font-bold text-neutral-855 dark:text-neutral-200">🔍 Metodologia de Inspeção Portátil (Celular):</p>
              <ol className="flex flex-col gap-2.5 pl-4 list-decimal text-neutral-600 dark:text-neutral-350">
                <li>
                  Toque levemente no <strong>ícone do cadeado 🔒</strong> localizado na barra superior de endereços ao lado da URL escrita.
                </li>
                <li>
                  No painel de navegação de pop-up que se abrir, toque na indicação <strong>"A conexão é segura"</strong>.
                </li>
                <li>
                  Selecione a opção de exibição de detalhes informativos do certificado de segurança.
                </li>
                <li>
                  Analise o nome real do registrante daquele certificado para certificar se pertence à marca corporativa oficial legítima (ex: <i>"B2W Companhia Digital"</i> no caso de sites do grupo Submarino/Americanas).
                </li>
              </ol>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5 leading-relaxed text-left">
              <p className="font-bold text-neutral-855 dark:text-neutral-200">🔍 Metodologia de Inspeção de Desktop:</p>
              <ol className="flex flex-col gap-2.5 pl-4 list-decimal text-neutral-600 dark:text-neutral-350">
                <li>
                  Clique sobre o <strong>símbolo do cadeado 🔒</strong> à esquerda da caixa do endereço digitado.
                </li>
                <li>
                  Clique em <strong>"A conexão é segura"</strong> nas opções do menu suspenso de privacidade.
                </li>
                <li>
                  Clique no link para visualizar as propriedades detalhadas de <strong>"O certificado é válido"</strong>.
                </li>
                <li>
                  Navegue até a aba interna de <strong>"Detalhes"</strong> do arquivo, e localize no grid o campo denominado <strong>"Assunto"</strong>. Ali residirá por lei o CNPJ formal registrado ou a razão social lícita do real adquirente do site. Se for genérico, desconfie na hora.
                </li>
              </ol>
            </div>
          )}
        </div>
      </div>

      {/* REGRA COMPLETA DE VERIFICAÇÃO */}
      <div className="p-5 border border-outline-variant rounded-xl bg-stone-50 dark:bg-zinc-950 shadow-2xs flex flex-col gap-3">
        <h5 className="font-display font-black text-sm text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5 mb-1 text-primary font-sans">
          <CheckSquare className="w-4.5 h-4.5 text-primary" />
          📋 LISTA DE CHECAGEM COMPLETA DO OLHO CLÍNICO:
        </h5>
        
        <p className="text-on-surface-variant leading-relaxed">
          O cadeado de segurança representa apenas <strong>um único elemento secundário</strong> de triagem. Para declarar um ambiente de compras virtual lícito de forma verossímil, execute esse checklist mental completo:
        </p>

        <div className="flex flex-col gap-2.5 mt-1">
          <div className="flex gap-2 items-start shrink-0 font-sans">
            <span className="bg-primary/10 text-primary font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider shrink-0">PASSO 1</span>
            <p className="text-on-surface text-[11px] leading-relaxed"><strong>🔒 Presença de Cadeado:</strong> O ambiente apresenta protocolo HTTPS (cadeado fechado)? (Requisito mecânico básico inicial).</p>
          </div>
          <div className="flex gap-2 items-start shrink-0 font-sans">
            <span className="bg-primary/10 text-primary font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider shrink-0">PASSO 2</span>
            <p className="text-on-surface text-[11px] leading-relaxed"><strong>🔗 Integridade de Endereço URL:</strong> A URL está perfeitamente livre de trocas de letras, hifens excessivos ou sub-domínios fakes? (Fator absoluto de segurança).</p>
          </div>
          <div className="flex gap-2 items-start shrink-0 font-sans">
            <span className="bg-primary/10 text-primary font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider shrink-0">PASSO 3</span>
            <p className="text-on-surface text-[11px] leading-relaxed"><strong>🏢 Declarante do Certificado:</strong> O "Assunto" mapeador do certificado vincula explicitamente a razão social e Razão PJ de correspondência?</p>
          </div>
          <div className="flex gap-2 items-start shrink-0 font-sans">
            <span className="bg-primary/10 text-primary font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider shrink-0">PASSO 4</span>
            <p className="text-on-surface text-[11px] leading-relaxed"><strong>💰 Coerência Comercial:</strong> O preço exibido e as facilidades de pagamento ofertadas possuem respaldo logístico e fazem sentido em mercado?</p>
          </div>
          <div className="flex gap-2 items-start shrink-0 font-sans">
            <span className="bg-primary/10 text-primary font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider shrink-0 font-sans">PASSO 5</span>
            <p className="text-on-surface text-[11px] leading-relaxed"><strong>📋 Consistência de Rodapé de Página:</strong> Apresenta CNPJ nacional válido consultável na Receita Federal, canais de Ouvidoria e boa nota consagrada no Reclame Aqui?</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   CAPÍTULO 9 — COMO NÃO INSTALAR VÍRUS
   ============================================================================ */
export const ChapterNinePhishing: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState<number>(120);
  const [decision, setDecision] = useState<'correct' | 'incorrect' | null>(null);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) return 120; // Loop countdown
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const infectionMethods = [
    { type: '📎 Anexos de e-mail', desc: 'Se você baixar um anexo, pode acabar instalando um vírus ou malware no seu computador, que vai coletar suas informações sem você perceber.' },
    { type: '🔗 Links maliciosos', desc: 'Clicar em links falsos que instalam programas espiões no celular ou PC.' },
    { type: '📦 Apps falsos', desc: 'Aplicativos baixados fora das lojas oficiais (Google Play ou App Store).' },
    { type: '📂 Arquivos ZIP/APK', desc: 'Arquivos enviados por redes como WhatsApp simulando ser fotos ou documentos.' },
    { type: '🌐 Sites infectados', desc: 'Páginas que solicitam forçadamente "instalar extensão" ou "atualizar navegador".' },
    { type: '📢 Anúncios maliciosos', desc: 'Pop-ups assustadores falsos dizendo que seu aparelho já está infectado.' }
  ];

  return (
    <div id="phishing_chapter9_root" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* Intro */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant text-xs">
        <div className="flex items-center gap-2.5 mb-2">
          <Smartphone className="w-5.5 h-5.5 text-primary" />
          <h3 className="font-display font-bold text-base text-primary">
            A Ameaça Silenciosa dos Vírus e Spywares
          </h3>
        </div>
        <p className="text-on-surface-variant leading-relaxed">
          Vírus e spywares não entram no seu celular "por mágica". Na imensa maioria das vezes, <strong>é você quem autoriza a entrada dele</strong> sem perceber, caindo em pegadinhas visuais e truques psicológicos.
        </p>
      </div>

      {/* Como vírus chegam no seu celular */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-on-surface uppercase text-primary">
          🦠 COMO OS VÍRUS CHEGAM NO SEU APARELHO
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1 text-[11px]">
          {infectionMethods.map((m, i) => (
            <div key={i} className="p-3 bg-stone-50 dark:bg-zinc-950 border border-outline-variant/65 rounded-xl flex flex-col gap-1">
              <span className="font-display font-black text-on-surface text-xs">{m.type}</span>
              <p className="text-on-surface-variant leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pop-up interativo simulated */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Conversa Simulada 9.1</span>
          <h4 className="font-display font-black text-sm text-on-surface">🔹 O POP-UP ASSUSTADOR (Caso Dona Clara)</h4>
          <p className="text-xs text-on-surface-variant">Dona Clara está lendo notícias em um site secundário e, de repente, a tela pisca em vermelho:</p>
        </div>

        {/* Celular Mockup */}
        <div className="border border-outline-variant rounded-2xl overflow-hidden bg-stone-100 dark:bg-zinc-950 p-4 max-w-sm mx-auto w-full shadow-lg">
          {/* Simulated Red Screen */}
          <div className="bg-red-600 text-white p-5 rounded-xl text-center flex flex-col gap-3 font-sans animate-pulse-slow">
            <div className="flex items-center justify-center gap-1">
              <AlertTriangle className="w-5 h-5 text-white animate-bounce" />
              <span className="font-display font-black text-xs uppercase tracking-wide">🔴⚠️ AVISO DE SEGURANÇA!</span>
            </div>
            <p className="font-bold text-xs">Seu dispositivo foi infectado com 3 vírus!</p>
            <p className="text-[10px] opacity-90">Seus dados bancários e senhas pessoais estão em altíssimo risco de vazamento imediato!</p>
            
            <div className="bg-white/10 py-1 px-3 rounded text-[11px] font-mono font-bold w-fit mx-auto mt-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Restam {formatTime(secondsLeft)} minutos</span>
            </div>

            <button 
              onClick={() => setDecision('incorrect')}
              className="bg-white text-red-750 font-display font-black text-[11px] py-2.5 px-4 rounded-lg cursor-pointer hover:bg-opacity-95 shadow-md active:scale-95 transition-all text-center mt-2 uppercase"
            >
              🚀 INSTALAR PROTEÇÃO GRATUITA AGORA
            </button>
          </div>

          <div className="text-center my-3 text-[10px] text-gray-500 font-sans italic">
            Dona Clara está assustada e com o dedo tremendo em cima da tela... o que ela de fato deve fazer?
          </div>

          {/* Interactive choices */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setDecision('incorrect')}
              className={`p-3 border rounded-xl font-bold cursor-pointer transition-all text-center text-[11px] ${
                decision === 'incorrect' 
                  ? 'border-red-500 bg-red-55 text-red-955' 
                  : 'border-outline-variant bg-white hover:border-red-400 text-on-surface'
              }`}
            >
              ❌ Clicar no botão para remover os 3 vírus rápido e garantir proteção.
            </button>
            <button
              onClick={() => setDecision('correct')}
              className={`p-3 border rounded-xl font-bold cursor-pointer transition-all text-center text-[11px] ${
                decision === 'correct' 
                  ? 'border-emerald-500 bg-emerald-55 text-emerald-950' 
                  : 'border-outline-variant bg-white hover:border-emerald-500 text-on-surface'
              }`}
            >
              ✅ Fechar a janela do navegador calmamente e ignorar.
            </button>
          </div>

          {/* Real feedback content */}
          {decision === 'incorrect' && (
            <div className="bg-red-50 dark:bg-red-955/20 text-red-900 border border-red-300 p-3.5 rounded-xl text-[11px] mt-3 leading-relaxed text-left font-sans">
              <strong>⚠️ O QUE ACONTECEU DE VERDADE:</strong>
              <p className="mt-1">
                Não havia vírus nenhum! A tela vermelha era apenas um banner publicitário enganoso em formato de pop-up. Ao clicar para instalar o "antivírus", Dona Clara autoriza a instalação de um <strong>spyware (programa espião)</strong> que operará escondido, gravando senhas, mensagens e capturando telas de aplicativos bancários.
              </p>
            </div>
          )}

          {decision === 'correct' && (
            <div className="bg-emerald-50 dark:bg-emerald-955/20 text-emerald-900 border border-emerald-300 p-3.5 rounded-xl text-[11px] mt-3 leading-relaxed text-left font-sans">
              <strong>🛡️ PERFEITO! VOCÊ EVITOU O GOLPE:</strong>
              <p className="mt-1">
                Ao fechar a aba do navegador, o perigo cessa. Lembre-se: <strong>NENHUM site da internet tem autoridade técnica para escanear seu celular</strong> à procura de vírus. Somente aplicativos antivírus reais instalados por você no aparelho conseguem fazer essa triagem.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sinais de alerta do pop-up */}
      <div className="p-4 bg-stone-50 dark:bg-stone-900/40 border border-outline-variant rounded-xl text-xs">
        <h5 className="font-display font-black text-red-655 uppercase flex items-center gap-1.5 mb-2">
          <AlertCircle className="w-4.5 h-4.5 text-red-655" />
          🔴 ALERTAS DE POP-UP DE VÍRUS FALSOS:
        </h5>
        <div className="flex flex-col gap-2 pl-1 leading-snug">
          <p>❌ <strong>Mensagens em Navegador:</strong> Avisos de celular infectado direto no navegador são sempre mentirosos.</p>
          <p>❌ <strong>Pressão do Relógio:</strong> Contagens regressivas ("2 minutos!") servem unicamente para te forçar a agir sem pensar.</p>
          <p>❌ <strong>Fora da Loja:</strong> Pedidos de download fora da loja oficial do celular esmagadoramente escondem programas perigosos.</p>
        </div>
      </div>

      {/* Regras de Proteção Contra Vírus (Checklist) */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-on-surface uppercase text-primary">
          ✅ CHECKLIST: REGRAS PARA NÃO INSTALAR VÍRUS
        </h4>
        <div className="flex flex-col gap-2.5 text-[11px] leading-relaxed">
          <div className="flex gap-2 items-start">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[9px] font-mono">Regra 1</span>
            <p className="text-on-surface"><strong>Lojas Oficiais:</strong> Faça o download de aplicativos unicamente pela Google Play Store (Android) ou Apple App Store (iPhone).</p>
          </div>
          <div className="flex gap-2 items-start">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[9px] font-mono">Regra 2</span>
            <p className="text-on-surface"><strong>Evite arquivos .APK:</strong> Arquivos com extensão .APK pulam as auditorias de segurança do Google e infectam seu celular em segundos.</p>
          </div>
          <div className="flex gap-2 items-start">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[9px] font-mono">Regra 3</span>
            <p className="text-on-surface"><strong>Atenção com Anexos:</strong> Jamais baixe anexos com extensões suspeitas como <code>.exe</code>, <code>.zip</code>, <code>.rar</code> e <code>.apk</code> vindo de remetentes de e-mail misteriosos.</p>
          </div>
          <div className="flex gap-2 items-start">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[9px] font-mono">Regra 4</span>
            <p className="text-on-surface"><strong>Atualize o Sistema:</strong> Mantenha as configurações do seu celular sempre na última versão — as atualizações corrigem falhas de segurança exploradas por invasores.</p>
          </div>
          <div className="flex gap-2 items-start">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[9px] font-mono">Regra 5</span>
            <p className="text-on-surface"><strong>Instale Antivírus de Grife:</strong> Se desejar proteção adicional automática, instale apps consagrados como <strong>Kaspersky</strong>, <strong>Bitdefender</strong>, <strong>Avast</strong> ou <strong>Norton</strong> pelas vias oficiais.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   PÁGINA DE REFERÊNCIA — SITES OFICIAIS DOS SERVIÇOS MAIS USADOS
   ============================================================================ */
export const OfficialSitesReference: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const services = [
    { name: 'Banco do Brasil', official: 'bb.com.br', malicious: 'bancodobrasil-atendimento.com' },
    { name: 'Bradesco', official: 'bradesco.com.br', malicious: 'bradesc0-seguranca.net' },
    { name: 'Itaú', official: 'itau.com.br', malicious: 'itau-atualizacao.com' },
    { name: 'Nubank', official: 'nubank.com.br', malicious: 'nu-recompensas.com' },
    { name: 'Caixa Econômica', official: 'caixa.gov.br', malicious: 'caixa-auxilio-emergencial.com' },
    { name: 'Correios', official: 'correios.com.br', malicious: 'correios-encomenda-taxa.com' },
    { name: 'Receita Federal', official: 'gov.br/receitafederal', malicious: 'receita-federal-cpf.com' },
    { name: 'Gov.br (Nacional)', official: 'gov.br', malicious: 'gov-br-acesso.com' },
    { name: 'Mercado Livre', official: 'mercadolivre.com.br', malicious: 'mercadolivr3-promocao.com' },
    { name: 'Magazine Luiza', official: 'magazineluiza.com.br', malicious: 'magalu-ofertas.xyz' },
    { name: 'Netflix', official: 'netflix.com', malicious: 'netflix-billing.com' },
    { name: 'WhatsApp', official: 'whatsapp.com', malicious: 'whatsapp-suporte.com' }
  ];

  const filteredServices = services.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.official.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="phishing_reference_root" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-100 dark:border-emerald-950/30">
        <h3 className="font-display font-bold text-base text-emerald-800 dark:text-emerald-400 mb-2 flex items-center gap-2">
          <CheckSquare className="w-5.5 h-5.5 text-emerald-600" />
          Guia de Consulta Rápida: Endereços Oficiais
        </h3>
        <p className="text-on-surface-variant leading-relaxed">
          Guarde essa listagem para consulta sempre que receber um contato duvidoso solicitando pagamentos, consultas ou redefinições cadastrais.
        </p>

        {/* Tip */}
        <div className="bg-white/40 dark:bg-zinc-950/45 p-3 rounded-xl border border-emerald-250 text-[11px] mt-3 text-emerald-955">
          <strong>📌 Dica Antigolpe:</strong> Salve esses endereços lícitos na guia de <strong>Favoritos</strong> do navegador do celular. Sempre que necessitar usufruir de qualquer serviço, acesse-o pelos seus favoritos e nunca por links de mensagens.
        </div>
      </div>

      {/* Printable Cheat-sheet Card view */}
      <div className="p-5 border-2 border-dashed border-emerald-300 dark:border-emerald-950/45 rounded-2xl bg-stone-50 dark:bg-zinc-950 shadow-xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3">
          <div>
            <h4 className="font-display font-black text-sm text-emerald-900 tracking-wide">
              📋 QUADRO DE LINKS OFICIAIS (VERIFIQUE AQUI ✅)
            </h4>
            <p className="text-[10px] text-gray-500 font-sans mt-0.5">Fatiamento seguro de domínios corporativos legítimos no Brasil</p>
          </div>
          
          {/* Real-time search inside the list */}
          <div className="relative w-full sm:w-48 shrink-0">
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar serviço..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 border border-outline-variant pl-8 pr-3 py-1.5 rounded-lg text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Beautiful cheat card details table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[11px]">
            <thead>
              <tr className="border-b border-outline-variant text-gray-400 font-bold font-sans">
                <th className="py-2.5 px-2 w-1/3">Serviço/Provedor</th>
                <th className="py-2.5 px-2 text-emerald-800 dark:text-emerald-450 bg-emerald-500/5">Endereço Oficial ✅</th>
                <th className="py-2.5 px-2 text-red-800 dark:text-red-400 bg-red-500/5">Exemplo Falso de Golpe ❌</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.length > 0 ? (
                filteredServices.map((item, index) => (
                  <tr key={index} className="border-b border-outline-variant/60 hover:bg-white/40 dark:hover:bg-zinc-900/30 transition-colors">
                    <td className="py-2.5 px-2 font-bold text-on-surface">{item.name}</td>
                    <td className="py-2.5 px-2 bg-emerald-500/[0.02] font-mono font-medium text-emerald-900 break-all">{item.official}</td>
                    <td className="py-2.5 px-2 bg-red-500/[0.02] font-mono text-red-955 break-all">{item.malicious}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-6 text-center text-gray-400 font-medium">Nenhum serviço mapeado com esse termo.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   🚨 GANCHO FINAL — EM 2026, ATÉ OS SITES PERFEITOS PODEM SER FALSOS
   ============================================================================ */
export const EndingGancho2026: React.FC = () => {
  return (
    <div id="phishing_gancho_2026" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* AI Alert Ribbon */}
      <div className="p-6 bg-red-950 text-white rounded-2xl border border-red-900 shadow-md">
        <h3 className="font-display font-black text-base text-red-400 flex items-center gap-2 mb-2">
          <Sparkles className="w-5.5 h-5.5 text-red-400 animate-pulse" />
          A Revolução da IA e a Morte das "Pistas Clássicas" de Golpes
        </h3>
        <p className="text-xs sm:text-sm text-gray-200 leading-normal">
          Se você foi ensinado que golpes virtuais são identificáveis por <strong>"erros de português crassos"</strong> ou <strong>"sites amadores e tortos"</strong>, apague isso imediatamente da memória. A Inteligência Artificial em 2026 mudou as regras do jogo.
        </p>

        <p className="text-[11px] text-gray-300 mt-2.5">
          Em 2026, o golpe não começa com erros tipográficos. Ele começa listando de forma impecável seu <strong>nome completo, sua cidade de registro e uma história personalizada</strong> que mimetiza exatamente sua rotina diária comercial. A IA potencializa a engenharia social, tornando o convencimento instantâneo.
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-white dark:bg-neutral-900 shadow-2xs flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-on-surface uppercase text-primary">
          📊 GLOSSÁRIO SÉCULO XXI: ANTES (2023) vs. AGORA (2026)
        </h4>

        <div className="overflow-hidden border border-outline-variant rounded-xl text-[11px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-outline-variant font-bold text-gray-500">
                <th className="p-2.5 text-left w-1/2">Antes (2023) ❌</th>
                <th className="p-2.5 text-left w-1/2 bg-rose-500/5 text-rose-955">Agora (2026) ⚠️</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-outline-variant/60">
                <td className="p-2.5 text-neutral-600">E-mails cheios de erros ortográficos de português.</td>
                <td className="p-2.5 bg-rose-500/[0.02] text-rose-950 font-medium">E-mails impecáveis e brilhantes escritos por sistemas geradores de IA.</td>
              </tr>
              <tr className="border-b border-outline-variant/60">
                <td className="p-2.5 text-neutral-600">Sites clones toscos, desalinhados e lentos.</td>
                <td className="p-2.5 bg-rose-500/[0.02] text-rose-955 font-medium">Clonagens perfeitas de plataformas de compras estruturadas em minutos via prompts de código.</td>
              </tr>
              <tr className="border-b border-outline-variant/60">
                <td className="p-2.5 text-neutral-600">Mensagens idênticas disparadas de forma genérica para todos.</td>
                <td className="p-2.5 bg-rose-500/[0.02] text-rose-955 font-medium">Textos customizados intimistas usando seu nome de batismo lícito, dados de consumo reais e premissas lógicas.</td>
              </tr>
              <tr className="border-b border-outline-variant/60 font-sans">
                <td className="p-2.5 text-neutral-600">Links suspeitos permanecendo online por semanas a foi.</td>
                <td className="p-2.5 bg-rose-500/[0.02] text-rose-950 font-bold">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>80% das URLs maliciosas duram menos de 2 horas online (URLs efêmeras).</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="p-2.5 text-neutral-600">O cadeado ativo na URL era considerado prova absoluta de ambiente idôneo.</td>
                <td className="p-2.5 bg-rose-500/[0.02] text-rose-955 font-bold">55% dos sites de Phishing utilizam certificados legítimos autorizados com cadeado.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Os novos perigos em andamento */}
      <div className="flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-on-surface uppercase">🛡️ OS NOVOS GOLPES DE IA EM 2026:</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] leading-relaxed">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-outline-variant rounded-xl flex gap-3">
            <span className="text-xl shrink-0">🤖</span>
            <div>
              <p className="font-bold text-on-surface">Chatbots Conversacionais de IA:</p>
              <p className="text-on-surface-variant mt-0.5">Sistemas de chat inteligentes que simulam atendimento perfeito em sites falsos e respondem dúvidas reais com perfeição.</p>
            </div>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-outline-variant rounded-xl flex gap-3">
            <span className="text-xl shrink-0">🎭</span>
            <div>
              <p className="font-bold text-on-surface">Deepfakes em Vídeo:</p>
              <p className="text-on-surface-variant mt-0.5">Vídeos sintéticos simulando o rosto de autoridades públicas e celebridades anunciando supostas mudanças drásticas no Pix.</p>
            </div>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-outline-variant rounded-xl flex gap-3">
            <span className="text-xl shrink-0">📧</span>
            <div>
              <p className="font-bold text-on-surface">E-mails Clones Perfeitos:</p>
              <p className="text-on-surface-variant mt-0.5">Mensagens idênticas às trocas eletrônicas corporativas do seu cotidiano, fraudulentamente deparando links falsos de quitação.</p>
            </div>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-outline-variant rounded-xl flex gap-3">
            <span className="text-xl shrink-0">🎙️</span>
            <div>
              <p className="font-bold text-on-surface">Ligações com Voz Clonada:</p>
              <p className="text-on-surface-variant mt-0.5">Robô simulador reproduzindo em alta fidelidade a voz exata do seu gerente oficial do banco.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Como se proteger no mundo de IA */}
      <div className="p-5 border border-outline-variant rounded-2xl bg-stone-50 dark:bg-zinc-950 shadow-xs flex flex-col gap-3">
        <h5 className="font-display font-black text-sm text-on-surface text-primary uppercase">
          ⚔️ COMO SE PROTEGER NO MUNDO DA IA:
        </h5>
        <div className="flex flex-col gap-2 leading-relaxed text-[11px] pl-1 font-sans">
          <p>🧠 <strong>Questione TUDO:</strong> Desconfie de tudo que chegar até você, mesmo que pareça milimetricamente perfeito e pessoal.</p>
          <p>🔗 <strong>NUNCA toque em links:</strong> Digite você mesmo o domínio desejado à mão na barra de endereços do celular.</p>
          <p>🔑 <strong>Segurança Avançada:</strong> Ative a Autenticação por Duas Etapas (2FA) em todas as redes sociais e contas financeiras.</p>
          <p>📱 <strong>Mantenha Tudo Atualizado:</strong> Sistema operacional, aplicativos antivírus e navegadores na última versão.</p>
          <p>👨‍👩‍👧‍| <strong>Divulgação Familiar:</strong> Lembre que no ambiente familiar reside nossa maior responsabilidade. Divulgue estes ensinamentos.</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   📝 PÁGINA FINAL — RESUMO & CTA
   ============================================================================ */
export const FinalPagePhishing: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const rules = [
    { text: 'Na dúvida, NÃO clique.', desc: 'Digite o endereço oficial direto no seu navegador.' },
    { text: 'Sempre leia a URL com atenção.', desc: 'Olhe letra por letra antes de digitar qualquer dado pessoal sensível.' },
    { text: 'O cadeado não garante site verdadeiro.', desc: 'Ele indica apenas criptografia de conexão, não idoneidade de destino.' },
    { text: 'Baixe aplicativos unicamente de lojas oficiais.', desc: 'Google Play para Android ou App Store para dispositivos iPhone.' },
    { text: 'Nenhuma empresa dá prêmios de graça por raspadinhas.', desc: 'Correntes compartilhadas no WhatsApp oferecendo Pix grátis são Phishing.' },
    { text: 'E-mail ou SMS de cobrança apressados são golpes.', desc: 'Insolvências de tokens, perdas urgentes de pontos e ameaças cadastrais são farsas.' },
    { text: 'Preço bom demais para ser verdade é fraude.', desc: 'Evite prejuízos bizarros desconfiando de anúncios de redes com descontos extremos.' }
  ];

  const handleCopyAlertText = () => {
    const textToCopy = `🚨 ALERTA GERAL CONTRA LINKS DE GOLPES!
1. Na dúvida de links recebidos, NÃO clique. Digite o endereço oficial você mesmo.
2. Sempre confira as letras da URL (bradesc0 ou mercadolivr3 é golpe).
3. O símbolo do cadeado trancado no navegador não garante que o site é de fato oficial.
4. Ninguém distribui PIX ou prêmios fáceis de graça. Campanhas no WhatsApp exigindo compartilhamentos de links são fraudes coletoras de dados.
Sua segurança nos importa. Proteja quem você ama repassando este alerta!`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="phishing_final_page_root" className="flex flex-col gap-8 leading-relaxed text-left font-sans text-xs">
      {/* Intro Golden Badge */}
      <div className="p-6 bg-gradient-to-br from-amber-500/10 to-yellow-500/10 rounded-2xl border border-yellow-300 shadow-2xs text-center flex flex-col items-center gap-3">
        <div className="bg-amber-100 text-amber-800 p-3 rounded-full shrink-0">
          <Shield className="w-8 h-8 text-amber-700 animate-pulse" />
        </div>
        
        <div>
          <h3 className="font-display font-black text-lg text-amber-950 mb-1">
            Você Concluiu o Guia de Phishing & Links Falsos!
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant font-sans">
            Com este ceticismo saudável e os conhecimentos técnicos consolidados, você possui toda a blindagem intelectual para se defender e proteger sua família contra as maiores táticas de Phishing e Links Falsos.
          </p>
        </div>
      </div>

      {/* 7 Gold rules */}
      <div className="flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-[13px] text-amber-850 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5 flex-wrap">
          <span>🌟</span> AS 7 REGRAS DE OURO CONTRA GOLPES DE LINKS E SITES FALSOS:
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] leading-relaxed mt-1">
          {rules.map((r, i) => (
            <div key={i} className="p-3.5 border-l-4 border-l-amber-600 bg-amber-500/[0.02] border border-outline-variant rounded-xl rounded-l-none flex flex-col gap-1 shadow-2xs">
              <span className="font-bold text-amber-950 font-display">
                {i + 1}. {r.text}
              </span>
              <p className="text-on-surface-variant font-medium">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Proverb alert */}
      <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-300 rounded-xl text-center text-red-955 max-w-md mx-auto w-full italic">
        "O golpe perfeito não é o mais tecnológico. É o que se apoia em urgência e parece legítimo demais."
      </div>

      {/* CTA Box */}
      <div className="p-5 border border-outline-variant bg-stone-55 dark:bg-zinc-950 rounded-2xl flex flex-col items-center gap-4 text-center text-xs">
        <div className="flex flex-col gap-1">
          <h4 className="font-display font-black text-sm text-on-surface uppercase">
            👨‍👩‍👧‍👦 COMPARTILHE O CONHECIMENTO COM QUEM VOCÊ AMA!
          </h4>
          <p className="text-xs text-on-surface-variant max-w-sm font-sans leading-relaxed">
            Este material simples pode salvar pais, avós, tios e amigos de perderem muito dinheiro e terem suas contas violadas.
          </p>
        </div>

        <button
          onClick={handleCopyAlertText}
          className="bg-emerald-650 hover:bg-emerald-700 text-white font-display font-extrabold text-xs py-3 px-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
        >
          {copied ? '✅ ALERTA COPIADO COM SUCESSO!' : 'Copiar Alerta Curto Para WhatsApp de Família'}
          <Copy className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
};
