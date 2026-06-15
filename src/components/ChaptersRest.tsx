import React from 'react';
import { 
  AlertTriangle, 
  CheckSquare, 
  Lock, 
  HelpCircle, 
  Video, 
  Award, 
  ArrowRight,
  TrendingUp, 
  Users, 
  Shield, 
  Download, 
  Smartphone, 
  ExternalLink,
  Phone,
  Check,
  X,
  MessageSquare,
  Briefcase,
  Mail,
  User,
  Trash2,
  AlertOctagon,
  CornerDownRight,
  ChevronDown
} from 'lucide-react';
import { SecurityScoreItem } from '../types';

interface ChapterSevenProps {
  checklist: SecurityScoreItem[];
  onToggleChecklist: (id: string) => void;
  securityLevel: { label: string; color: string };
  securityPercent: number;
}

/* ============================================================================
   CAPÍTULO 4: FALSO SUPORTE TÉCNICO (WhatsApp e Banco)
   ============================================================================ */
export const ChapterFour: React.FC = () => {
  const [activeSub, setActiveSub] = React.useState<'c41' | 'c42'>('c41');
  const [tapHelp, setTapHelp] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6 bg-white dark:bg-neutral-900 p-4 sm:p-6 rounded-2xl border border-outline-variant shadow-xs">
      <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold uppercase tracking-wider font-display">Alerta do Capítulo 4 — Engenharia com Autoridade</p>
          <p className="mt-1 leading-normal font-sans">
            Os criminosos utilizam fotos profissionais, logotipos de grandes corporações e simulam ferramentas oficiais ("selos verificados") ou centrais telefônicas reais para assustar a vítima com ameaças imediatas de suspensão de serviços ou clonagem técnica da sua conta.
          </p>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="flex flex-col gap-2.5">
        <span className="text-[11px] font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário de falso suporte:</span>
        <div className="grid grid-cols-2 gap-1.5 bg-surface-container-high p-1 rounded-xl border border-outline-variant">
          <button
            onClick={() => { setActiveSub('c41'); setTapHelp(null); }}
            className={`py-2.5 px-1.5 rounded-lg text-center text-xs sm:text-xs font-bold font-display transition-all cursor-pointer ${activeSub === 'c41' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Conversa 4.1: Suporte WhatsApp ✅
          </button>
          <button
            onClick={() => { setActiveSub('c42'); setTapHelp(null); }}
            className={`py-2.5 px-1.5 rounded-lg text-center text-xs sm:text-xs font-bold font-display transition-all cursor-pointer ${activeSub === 'c42' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Conversa 4.2: Falsa Central Bancária 📞
          </button>
        </div>
      </div>

      {/* CONVERSA 4.1 — FALSO SUPORTE DO WHATSAPP */}
      {activeSub === 'c41' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-200">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Ana recebe uma mensagem de uma conta com o logotipo do WhatsApp e um selo de "verificado" (que na verdade é apenas um emoji ✅ inserido manualmente ao lado do nome do perfil):
          </div>

          {/* WhatsApp UI Simulation */}
          <div className="bg-[#efeae2] rounded-2.5xl border border-neutral-300 dark:border-neutral-800 p-4 flex flex-col font-sans max-w-md mx-auto w-full shadow-inner">
            {/* Header */}
            <div className="bg-[#075e54] text-white px-3 py-2 rounded-t-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs border border-white/20 select-none">
                W
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-xs leading-none flex items-center gap-1">
                  Suporte WhatsApp ✅
                </h4>
                <p className="text-[9px] text-emerald-100 opacity-95 leading-none mt-0.5">Conta Oficial</p>
              </div>
            </div>

            {/* Content body */}
            <div className="my-4 flex flex-col gap-3">
              {/* Message from scammer Support */}
              <div className="self-start max-w-[85%] bg-white p-3 rounded-lg block text-left shadow-xs relative border-l-4 border-l-amber-500">
                <p className="font-bold text-[#075e54] text-[11px] mb-1">Equipe de Segurança WhatsApp</p>
                
                <p className="text-[11px] text-neutral-800 leading-normal">
                  <strong className="text-red-650 block mb-1">🔒 AVISO DE SEGURANÇA</strong>
                  Prezado(a) usuário(a),<br/><br/>
                  Identificamos uma tentativa de acesso não autorizado à sua conta de WhatsApp. Para proteger sua conta e evitar o bloqueio permanente, é necessário confirmar sua identidade.<br/><br/>
                  Por favor, clique no link abaixo para fazer a verificação:<br/>
                  <strong className="text-blue-600 underline">🔗 www.whatsapp-suporte-verificacao.com</strong><br/><br/>
                  ⏰ <span className="font-bold text-red-600">Você tem 12 horas</span> para realizar a verificação ou sua conta será suspensa.
                </p>
                <div className="flex justify-between items-center mt-2 pt-1 border-t border-slate-100">
                  <span className="text-[9px] text-neutral-400">11:05</span>
                  <button 
                    onClick={() => setTapHelp('alert_link')} 
                    className="text-[9px] bg-red-100 hover:bg-red-200 text-red-700 px-1.5 py-0.5 rounded cursor-pointer font-bold"
                  >
                    Analisar Linhas
                  </button>
                </div>
              </div>

              {/* Ana's Answer */}
              <div className="self-end max-w-[80%] bg-[#dcf8c6] p-2 rounded-lg block text-right shadow-xs">
                <p className="text-[11px] text-neutral-800">Ai meu Deus! Vou perder minha conta!</p>
                <span className="text-[8px] text-neutral-400 block mt-0.5">11:06</span>
              </div>

              {/* Explanation action */}
              <div className="p-2.5 bg-neutral-200/60 dark:bg-neutral-800/80 rounded-lg text-center text-[10.5px] italic text-on-surface-variant leading-tight">
                (Ana clica no link e insere seu número de telefone e o código de verificação recebido numa página falsa controlada)
              </div>
            </div>

            {/* Interactive explanations */}
            {tapHelp && (
              <div className="p-3 bg-white dark:bg-neutral-900 rounded-lg border border-red-200 flex flex-col gap-1.5 animate-in slide-in-from-bottom border-l-4 border-l-red-600 select-none">
                <div className="flex justify-between items-center border-b border-neutral-100 pb-1">
                  <h5 className="font-bold text-red-650 text-xs">PÁGINA CIBERNÉTICA DE ISCA</h5>
                  <button onClick={() => setTapHelp(null)} className="p-0.5 rounded-full hover:bg-neutral-100"><X className="w-3.5 h-3.5" /></button>
                </div>
                <p className="text-[10.5px] text-neutral-600 dark:text-neutral-300 leading-normal">
                  Este link direciona a uma réplica perfeita que força a entrada do seu número. O sequestrador o usa para disparar o pedido real do SMS oficial do WhatsApp para o seu próprio aparelho e interceptá-lo.
                </p>
              </div>
            )}
          </div>

          {/* SINAIS DE ALERTA SECTION */}
          <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 sm:p-5 border border-red-200 flex flex-col gap-3">
            <h4 className="font-display font-black text-sm text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              🔴 PARE AQUI! VEJA OS SINAIS DE ALERTA:
            </h4>
            <div className="flex flex-col gap-2 p-1.5 bg-white dark:bg-neutral-900 rounded-xl border border-red-100">
              <div className="p-2.5 flex items-start gap-3 border-b border-slate-100">
                <span className="font-black text-xs text-red-600 flex-shrink-0 mt-0.5">❌ SINAL 1</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  O WhatsApp verdadeiro <strong className="text-on-surface font-bold">NUNCA envia mensagens diretas em canais pessoais exigindo que você clique em links de validação</strong>.
                </p>
              </div>
              <div className="p-2.5 flex items-start gap-3 border-b border-slate-100">
                <span className="font-black text-xs text-red-600 flex-shrink-0 mt-0.5">❌ SINAL 2</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface font-bold">O selo &ldquo;✅&rdquo; é um simples emoji colocado no próprio nome do contato</strong> para iludir. A conta corporativa real traz um selo verde de forma externa <span className="font-semibold text-emerald-600">ao lado do nome</span> (não dentro dele!).
                </p>
              </div>
              <div className="p-2.5 flex items-start gap-3 border-b border-slate-100">
                <span className="font-black text-xs text-red-600 flex-shrink-0 mt-0.5">❌ SINAL 3</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface font-bold">O link é falso!</strong> O site único e real é <code className="bg-slate-100 px-1 rounded text-red-600">whatsapp.com</code>. Endereços paralelos adicionais como <code className="bg-slate-100 px-1 rounded text-red-600">whatsapp-suporte-verificacao.com</code> são sempre iscas do crime organizado.
                </p>
              </div>
              <div className="p-2.5 flex items-start gap-3 border-b border-slate-100">
                <span className="font-black text-xs text-red-600 flex-shrink-0 mt-0.5">❌ SINAL 4</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface font-bold">Tom implacável de ameaça e urgência extrema</strong> (&ldquo;12 horas sob pena de ser suspenso indefinidamente&rdquo;) serve para impedir o questionamento lógico. Realize as validações com calma.
                </p>
              </div>
              <div className="p-2.5 flex items-start gap-3">
                <span className="font-black text-xs text-red-600 flex-shrink-0 mt-0.5">❌ SINAL 5</span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface font-bold">A conta oficial global do WhatsApp é do tipo unilateral informativo</strong>, o que significa que o seu aplicativo de chat normal não irá exibir nem permitir caixas de texto de respostas!
                </p>
              </div>
            </div>
          </div>

          {/* VERIFY GUIDE */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              🟢 COMO IDENTIFICAR A CONTA REAL DO WHATSAPP:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg flex gap-2 border border-emerald-100">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Tem selo verde oficial (não emoji) ao lado do nome da empresa.</span>
              </div>
              <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg flex gap-2 border border-emerald-100">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>O sistema impede qualquer envio de texto de resposta do usuário.</span>
              </div>
              <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg flex gap-2 border border-emerald-100">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Nunca solicita senhas privadas, códigos SMS ou documentações civis.</span>
              </div>
              <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg flex gap-2 border border-emerald-100">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Links externos para autenticar contas nunca são enviados.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONVERSA 4.2 — FALSA CENTRAL DO BANCO */}
      {activeSub === 'c42' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-200">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Seu José, de 67 anos, recebe uma ligação de voz no celular. O identificador eletrônico de chamadas exibe ostensivamente o nome <strong className="text-on-surface">&ldquo;Banco do Brasil&rdquo;</strong>:
          </div>

          {/* Voice phone call screen */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl max-w-md mx-auto w-full flex flex-col justify-between min-h-[360px] relative overflow-hidden">
            <div className="text-center pt-2 relative z-10">
              <span className="text-[9px] text-amber-400 font-bold tracking-widest uppercase bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">📞 CHAMDADA DE VOZ RECEBIDA</span>
              <h4 className="font-display font-black text-lg mt-3 text-white">Central de Seguridade (spoofing)</h4>
              <p className="text-[11px] text-emerald-400 font-medium mt-1">Identificado: Banco do Brasil 🏢</p>
            </div>

            {/* Transcript Feed */}
            <div className="my-5 bg-slate-800 p-3 rounded-xl text-[11px] font-mono space-y-2 border border-slate-700/50 relative z-10 max-h-[170px] overflow-y-auto leading-normal">
              <div>
                <span className="text-amber-400 font-bold">[Golpista]</span> Boa tarde, seu José. Aqui é a Ana Clara, da central de segurança do Banco do Brasil. O senhor tem um minuto? É urgente.
              </div>
              <div>
                <span className="text-sky-400 font-bold">[Seu José]</span> Sim, o que foi?
              </div>
              <div>
                <span className="text-amber-400 font-bold">[Golpista]</span> Senhor, nós detectamos uma transferência suspeita de R$ 4.800 na sua conta para um destinatário desconhecido. O senhor autorizou essa transação?
              </div>
              <div>
                <span className="text-sky-400 font-bold">[Seu José]</span> Não! De jeito nenhum! Ixe, cancela isso!
              </div>
              <div>
                <span className="text-amber-400 font-bold">[Golpista]</span> Foi o que imaginamos. Não se preocupe, nós vamos bloquear agora. Mas para isso, preciso confirmar alguns dados. O senhor pode me informar o número da sua agência e conta?
              </div>
              <div>
                <span className="text-sky-400 font-bold">[Seu José]</span> É agência 1234, conta 56789-0.
              </div>
              <div className="bg-amber-950/30 p-2 rounded-lg border border-amber-700/40">
                <span className="text-amber-400 font-bold">[Golpista]</span> Certo. Agora, para confirmar sua identidade e bloquear os fundos, preciso que instale um aplicativo de segurança nacional no celular. Vou mandar o link do app no seu SMS e você clica, tudo bem?
              </div>
            </div>

            {/* Animated SMS block */}
            <div className="bg-[#121824] p-2.5 rounded-lg border border-slate-700 text-[10px] font-sans text-left text-slate-300 mx-1 mb-2 relative z-10">
              <span className="text-[9px] text-[#2563eb] font-bold block">📱 NOVO SMS RECEBIDO:</span>
              &ldquo;Banco do Brasil - Instale o app de segurança: <span className="text-blue-400 underline">www.bb-seguranca-app.com</span>&rdquo;
            </div>

            <div className="text-center text-[10px] text-slate-400 italic">
              Golpista: &ldquo;Recebeu? É só clicar e instalar. É o aplicativo oficial de proteção do banco.&rdquo;
            </div>
          </div>

          {/* TRAGIC EXPLANATION */}
          <div className="bg-amber-50 dark:bg-amber-950/10 p-5 rounded-2xl border border-amber-200 text-xs flex flex-col gap-2">
            <h4 className="font-display font-bold text-sm text-amber-800 dark:text-amber-400">⚠️ O QUE ACONTECEU NA VERDADE:</h4>
            <div className="flex flex-col gap-2 text-on-surface-variant font-sans leading-relaxed">
              <p>
                <strong className="text-on-surface">1. Nenhuma transação suspeita existia:</strong> O golpista inventou na hora o montante fictício de R$ 4.800 para gerar desespero e fazer com que seu José agisse sem hesitar.
              </p>
              <p>
                <strong className="text-on-surface">2. O &ldquo;aplicativo de segurança&rdquo; é um vírus espião:</strong> Este instalador é um programa de acesso remoto (malware Trojan). Uma vez instalado, permite que a quadrilha controle seu celular de longe, registrando senhas bancárias e limpando as poupanças.
              </p>
              <p>
                <strong className="text-on-surface">3. Tecnologia de Spoofing de número:</strong> Hackers modificam facilmente os dados de transmissão do sinal telefônico de origem. Mesmo com o logotipo e o nome oficial exibidos no sinal, a ligação é externa e criminosa.
              </p>
            </div>
          </div>

          {/* PREVENTIVE ACTION STEPS */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O QUE SEU JOSÉ DEVERIA TER FEITO:
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed">
              <div className="flex items-start gap-2">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-700 flex-shrink-0 mt-0.5"><Phone className="w-3.5 h-3.5" /></div>
                <span><strong>Desligar a ligação imediatamente:</strong> Nunca converse, refute ou escute instruções de "segurança" inesperadas por telefone.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-700 flex-shrink-0 mt-0.5"><Shield className="w-3.5 h-3.5" /></div>
                <span><strong>Ligar para o número do VERSO DO CARTÃO:</strong> Use exclusivamente o telefone oficial impresso no plástico do seu banco para esclarecimentos.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-700 flex-shrink-0 mt-0.5"><Users className="w-3.5 h-3.5" /></div>
                <span><strong>Ir pessoalmente à agência:</strong> Caso reste qualquer suspeita sobre depósitos, tire satisfações presenciais com o seu gerente.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-[#fee2e2] text-red-700 p-1 rounded-full flex-shrink-0 mt-0.5"><X className="w-3.5 h-3.5" /></div>
                <span><span className="font-bold text-red-700">BANCOS NUNCA PEDEM</span> que você instale aplicativos de links externos ou arquivos recebidos por SMS.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-[#fee2e2] text-red-700 p-1 rounded-full flex-shrink-0 mt-0.5"><X className="w-3.5 h-3.5" /></div>
                <span><span className="font-bold text-red-700">BANCOS NUNCA SOLICITAM</span> senhas, as chaves PIX de cancelamento ou o CVV de cartões.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 5: LINKS FALSOS (PHISHING)
   ============================================================================ */
export const ChapterFive: React.FC = () => {
  const [activeSub, setActiveSub] = React.useState<'c51' | 'c52' | 'c53'>('c51');

  return (
    <div className="flex flex-col gap-6 bg-white dark:bg-neutral-900 p-4 sm:p-6 rounded-2xl border border-outline-variant shadow-xs">
      <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-200/50 flex gap-3 text-xs text-teal-800 dark:text-teal-300">
        <TrendingUp className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold uppercase tracking-wider font-display">Alerta do Capítulo 5 — Iscas e Links Falsos</p>
          <p className="mt-1 leading-normal font-sans">
            O Phishing utiliza apelos de prêmios, encomendas em trâmite alfandegário ou promessas de renda para forçar o clique rápido em domínios clonados, recolhendo dados e chaves bancárias das vítimas.
          </p>
        </div>
      </div>

      {/* Tabs selector */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário de link falso:</span>
        <div className="grid grid-cols-3 gap-1 bg-surface-container-high p-1 rounded-xl border border-outline-variant text-[10px] sm:text-xs">
          <button
            onClick={() => setActiveSub('c51')}
            className={`py-2 px-1 rounded-md text-center font-bold font-display transition-all cursor-pointer ${activeSub === 'c51' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            5.1 Promoção Falsa 🎁
          </button>
          <button
            onClick={() => setActiveSub('c52')}
            className={`py-2 px-1 rounded-md text-center font-bold font-display transition-all cursor-pointer ${activeSub === 'c52' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            5.2 Entrega Falsa 📦
          </button>
          <button
            onClick={() => setActiveSub('c53')}
            className={`py-2 px-1 rounded-md text-center font-bold font-display transition-all cursor-pointer ${activeSub === 'c53' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            5.3 Vaga de Emprego R$ 💼
          </button>
        </div>
      </div>

      {/* 5.1 FALSA PROMOÇÃO */}
      {activeSub === 'c51' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-200">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Patrícia recebe uma mensagem marcada como encaminhada repetidas vezes no grupo oficial de comunicação da sua família:
          </div>

          {/* Group Whatsapp UI Mockup */}
          <div className="bg-[#efeae2] rounded-2.5xl p-4 flex flex-col font-sans max-w-md mx-auto w-full border border-neutral-300">
            <div className="bg-[#075e54] text-white px-3 py-2 rounded-t-xl flex justify-between items-center text-xs">
              <span className="font-bold">Família Unida ❤️</span>
              <span className="text-[10px] opacity-75">16:33</span>
            </div>

            <div className="my-4 flex flex-col gap-3">
              {/* Aunt Marcia message */}
              <div className="self-start max-w-[85%] bg-white p-3 rounded-lg block text-left shadow-xs border-l-4 border-l-emerald-500">
                <span className="text-[10px] text-emerald-700 font-bold block mb-0.5">Tia Márcia</span>
                <span className="text-[9px] text-amber-600 bg-amber-50 rounded px-1.5 py-0.5 font-bold inline-block mb-1">📢 Encaminhada muitas vezes</span>
                
                <p className="text-[11px] text-neutral-800 leading-normal">
                  Gente olha isso!! O Mercado Livre tá dando vale-compras de R$ 500 de aniversário!! É só clicar e responder 3 perguntas! Eu já ganhei o meu! 🎉🎁<br/><br/>
                  <strong className="text-red-650">🔗 www.mercadolivr3-aniversario-premio.com/ganhe</strong><br/><br/>
                  Tem que compartilhar com 10 pessoas pra liberar o prêmio!
                </p>
              </div>

              {/* Action */}
              <div className="p-2.5 bg-neutral-200/60 dark:bg-neutral-800/80 rounded-lg text-center text-[10.5px] italic text-on-surface-variant leading-tight">
                (Patrícia clica no link. Abre uma página idêntica ao Mercado Livre. Ela responde as perguntas fáceis e a página exige CPF, Nome Completo e Dados do Cartão de Crédito para &ldquo;depositar o vale-compras&rdquo;)
              </div>
            </div>
          </div>

          {/* PARE AQUI! */}
          <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 sm:p-5 border border-red-200 flex flex-col gap-3">
            <h4 className="font-display font-black text-sm text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              🔴 PARE AQUI! VEJA OS SINAIS DE ALERTA:
            </h4>
            <div className="flex flex-col gap-2 bg-white dark:bg-neutral-900 rounded-xl border border-red-100 p-2 text-xs text-on-surface-variant">
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700 font-bold">❌ Sinal 1: Endereço adulterado:</strong> Veja que o link traz <code className="bg-slate-100 p-0.5 rounded text-red-650">mercadolivr3</code> (com número 3). Sites legítimos usam domínios corretos sem letras trocadas.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700 font-bold">❌ Sinal 2: Corrente forçada:</strong> O pedido para reenviar a 10 pessoas serve exclusivamente para gerar tráfego e fazer com que a farsa viralize organicamente.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700 font-bold">❌ Sinal 3: Dinheiro fácil inexistente:</strong> Nenhuma empresa do Brasil dá vale-compras gordos em troca de simples questionários.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700 font-bold">❌ Sinal 4: Pedidos abusivos de dados:</strong> Exigir senhas e número completo de cartão em promoções de WhatsApp é fraude pura.</p>
              <p className="p-1"><strong className="text-red-700 font-bold">❌ Sinal 5: Alerta do aplicativo:</strong> O próprio sistema mostra &ldquo;Encaminhada muitas vezes&rdquo;, indicando mensagens em massa de correntes.</p>
            </div>
          </div>

          {/* VERIFY SECTIONS */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ COMO VERIFICAR SE UM LINK É VERDADEIRO:
            </h4>
            <ul className="text-xs text-on-surface-variant space-y-2.5 list-disc pl-4 leading-normal font-sans">
              <li><strong>Olhe o endereço com atenção redobrada:</strong> Letras duplicadas ou extensões incomuns (<code className="bg-slate-150 px-1 rounded">.xyz, .top, .click, .net</code>) apontam golpe.</li>
              <li><strong>Digite o link oficial você mesmo:</strong> Abra o navegador de internet e digite o site original (ex: <code className="bg-slate-150 px-1 rounded">mercadolivre.com.br</code>) para checar se a oferta existe lá.</li>
              <li><strong>Baixe apps apenas na loja oficial:</strong> Não use links externos que façam o download de pacotes APK.</li>
              <li className="font-bold text-on-surface">Lembre-se sempre: Se é bom demais para ser verdade, certifique-se de que é golpe.</li>
            </ul>
          </div>
        </div>
      )}

      {/* 5.2 FALSA ENTREGA */}
      {activeSub === 'c52' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-200">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Ricardo, que faz compras de e-commerce rotineiramente, recebe uma mensagem de uma conta com foto e logo corporativo falsos:
          </div>

          {/* WhatsApp Correios Chat Mockup */}
          <div className="bg-[#efeae2] rounded-2.5xl p-4 flex flex-col font-sans max-w-md mx-auto w-full border border-neutral-300">
            <div className="bg-[#075e54] text-white px-3 py-2 rounded-t-xl flex gap-2 items-center text-xs">
              <div className="w-6 h-6 rounded-full bg-yellow-400 text-blue-800 font-bold flex items-center justify-center text-[9px] select-none">
                C
              </div>
              <span className="font-bold">Correios Atendimento</span>
            </div>

            <div className="my-4 flex flex-col gap-2">
              <div className="self-start max-w-[85%] bg-white p-3 rounded-lg block text-left shadow-xs border-l-4 border-l-amber-600">
                <p className="text-[11px] text-neutral-800 leading-normal">
                  📦 <strong className="text-amber-700">AVISO DE ENTREGA</strong><br/><br/>
                  Olá Ricardo! Sua encomenda está retida na central de distribuição por falta de pagamento de taxa alfandegária.<br/><br/>
                  <strong>Encomenda:</strong> BR982374561XX<br/>
                  <strong>Status:</strong> RETIDA ❌<br/>
                  <strong>Taxa pendente:</strong> R$ 47,90<br/><br/>
                  Para liberar sua encomenda, pague a taxa pelo link abaixo:<br/>
                  <strong className="text-blue-600 underline">🔗 www.correios-taxas-liberacao.com/pagar</strong><br/><br/>
                  ⏰ Prazo: 24 horas ou a encomenda será devolvida ao exterior.
                </p>
                <span className="text-[8px] text-neutral-400 block mt-1.5">10:22</span>
              </div>
            </div>
          </div>

          {/* SINAIS DE ALERTA */}
          <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 sm:p-5 border border-red-200 flex flex-col gap-3">
            <h4 className="font-display font-black text-sm text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              🔴 PARE AQUI! VEJA OS SINAIS DE ALERTA:
            </h4>
            <div className="flex flex-col gap-2.5 bg-white dark:bg-neutral-900 rounded-xl border border-red-100 p-3 text-xs leading-relaxed">
              <p>📍 <strong className="text-red-700 font-bold">Sinal 1: Cobranças indevidas:</strong> Os Correios nunca cobram de forma proativa tarifas, taxas ou retenções alfandegárias enviando mensagens por WhatsApp.</p>
              <p>📍 <strong className="text-red-700 font-bold">Sinal 2: Endereço mentiroso:</strong> O site verdadeiro é unicamente <code className="bg-slate-100 px-1 rounded text-red-650">correios.com.br</code>. Endereços modificados são armadilhas para o cartão.</p>
              <p>📍 <strong className="text-red-700 font-bold">Sinal 3: Falsa pressão de 24 horas:</strong> Usam o pânico de retorno da mercadoria para evitar que a vítima pense.</p>
              <p>📍 <strong className="text-red-700 font-bold">Sinal 4: Uso de dados vazados:</strong> Eles pegam nomes reais em massivos vazamentos públicos clandestinos para passar idoneidade.</p>
            </div>
          </div>

          {/* PREVENT STEPS */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O QUE RICARDO DEVERIA FAZER:
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed">
              <p>1. <strong>Rastrear direto no site oficial:</strong> Acesse de forma independente a barra oficial em <a href="https://www.correios.com.br" className="text-primary underline font-bold" target="_blank" rel="noreferrer">www.correios.com.br</a> e introduza o código lá.</p>
              <p>2. <strong>Falar com telefone de SAC:</strong> Tire satisfação no canal 3003-0100.</p>
              <p>3. <strong>Excluir o chat:</strong> Apague o histórico e bloqueie o celular correspondente.</p>
            </div>
          </div>
        </div>
      )}

      {/* 5.3 FALSA VAGA DE EMPREGO */}
      {activeSub === 'c53' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-200">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Fernanda, que procura recolocação e distribuiu currículos em redes de emprego, recebe uma mensagem sedutora de um número estrangeiro com DDD de outro país:
          </div>

          {/* Job Mockup chat */}
          <div className="bg-[#efeae2] rounded-2.5xl p-4 flex flex-col font-sans max-w-md mx-auto w-full border border-neutral-300">
            <div className="bg-[#075e54] text-white px-3 py-2 rounded-t-xl flex justify-between items-center text-xs">
              <span className="font-bold">🌐 Seleção Rápida</span>
              <span className="text-[9px] opacity-75">08:15</span>
            </div>

            <div className="my-4 flex flex-col gap-3">
              <div className="self-start max-w-[85%] bg-white p-3 rounded-lg block text-left shadow-xs border-l-4 border-l-amber-500">
                <p className="text-[11px] text-neutral-800 leading-normal">
                  🌟 <strong className="text-primary uppercase">VAGA DE EMPREGO — URGENTE</strong> 🌟<br/><br/>
                  Olá! Você foi selecionado(a) para trabalhar com avaliações de produtos online.<br/><br/>
                  💰 <strong>Salário:</strong> R$ 3.000 a R$ 8.000/mês<br/>
                  🏠 Trabalho 100% home office<br/>
                  ⏰ Apenas 2-3 horas por dia<br/>
                  📱 Só precisa do aparelho celular<br/><br/>
                  Para começar agora, clique no link de cadastro corporativo abaixo:<br/>
                  <strong className="text-blue-600 underline">🔗 www.trabalhe-em-casa-renda.com/cadastro</strong><br/><br/>
                  ⚡ Vagas limitadas! <span className="font-bold text-red-600">Apenas 15 restantes</span>.
                </p>
              </div>

              {/* Action description */}
              <div className="p-2.5 bg-neutral-200/60 dark:bg-neutral-800/80 rounded-lg text-xs italic text-on-surface-variant leading-relaxed">
                (Fernanda se empolga, realiza o cadastro rápido. Logo em seguida, um falso &ldquo;supervisor&rdquo; entra em contato alegando que ela precisa fazer um Pix de <span className="font-bold text-red-600">R$ 97</span> para &ldquo;liberar as credenciais da plataforma&rdquo; e mais <span className="font-bold text-red-600">R$ 150</span> para validar um curso técnico de segurança cibernética obrigatório)
              </div>
            </div>
          </div>

          {/* RED ALERT */}
          <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 sm:p-5 border border-red-200 flex flex-col gap-3">
            <h4 className="font-display font-black text-sm text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              🔴 PARE AQUI! VEJA OS SINAIS DE ALERTA:
            </h4>
            <div className="flex flex-col gap-2 bg-white dark:bg-neutral-900 rounded-xl border border-red-100 p-2.5 text-xs text-on-surface-variant">
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700">❌ Sinal 1: Remuneração utópica:</strong> R$ 8.000 de salário fixo para apenas 2 horas de bicos de cliques por celular simples é incoerente.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700">❌ Sinal 2: Sem funil:</strong> Contratações que não envolvem entrevistas de recursos humanos, apresentação de portfólios ou testes reais são fraudulentas.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700">❌ Sinal 3: Pressão de urgência:</strong> Indicar poucas vagas disponíveis apressa a tomada de ação e impossibilita o discernimento cuidadoso.</p>
              <p className="p-1 border-b border-neutral-100"><strong className="text-red-700">❌ Sinal 4: Cobrança reversa de taxas:</strong> Nenhuma empresa legítima do mundo exige dinheiros, depósitos ou adiantamentos financeiros do candidato à vaga!</p>
              <p className="p-1"><strong className="text-red-700">❌ Sinal 5: Seleção fantasma:</strong> Você é selecionada para corporações das quais nunca sequer preencheu formulários legítimos na internet.</p>
            </div>
          </div>

          {/* REGRA DE OURO */}
          <div className="bg-[#EFF6FF] border border-primary-container p-5 rounded-2xl flex gap-4 leading-relaxed shadow-xs">
            <div className="bg-primary/25 text-primary p-2 rounded-full h-fit flex-shrink-0">
              <Shield className="w-6 h-6 fill-primary-container/20 text-primary" />
            </div>
            <div>
              <p className="font-display text-[14px] font-black text-primary uppercase tracking-tight mb-0.5">REGRA DE OURO DO CANDIDATO</p>
              <p className="text-xs sm:text-sm font-bold text-on-surface leading-normal font-sans">
                Trabalho de verdade PAGA você pela sua força e tempo de trabalho. Se é você quem precisa depositar dinheiro para poder trabalhar, é GOLPE SEM EXCEÇÕES.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 6: SEQUESTRO VIA QR CODE (WHATSAPP WEB)
   ============================================================================ */
export const ChapterSix: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 bg-white dark:bg-neutral-900 p-4 sm:p-6 rounded-2xl border border-outline-variant shadow-xs">
      <div className="p-4 bg-red-500/10 rounded-2xl border border-red-200/50 flex gap-3 text-xs text-red-800 dark:text-red-300 animate-in fade-in">
        <AlertTriangle className="w-5 h-5 text-red-650 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold uppercase tracking-wider font-display">O Sequestro com Câmera do WhatsApp Web</p>
          <p className="mt-1 leading-normal font-sans">
            Os sequestradores convencem as vítimas a apontar a câmera do celular de forma inocente para QR Codes alegando ser de promoções.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display font-medium text-lg text-primary">A Engenharia do Falso Sorteio ou Suporte Corporativo</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Criminosos forjam páginas e criam anúncios dizendo que para liberar cupons, bônus adicionais ou suporte governamental grátis, é preciso apenas fazer a leitura rápida do QR Code impresso no folheto digital. Ao abrir o leitor do seu próprio celular, as vítimas apontam para o código (que na verdade é o <strong className="text-on-surface">WhatsApp Web de acoplamento de computadores</strong> controlado pelo hack). Com isso, você autoriza o espelhamento completo da sua conta ao invasor instantaneamente.
        </p>
      </div>

      <div className="p-5 bg-surface-container-low rounded-xl border border-outline-variant flex flex-col gap-2 font-sans">
        <h4 className="font-bold text-sm text-on-surface flex items-center gap-1">🛡️ Como se Blindar de Forma Absoluta:</h4>
        <p className="text-xs text-on-surface-variant leading-relaxed mt-1">
          O leitor de vinculação nativo do WhatsApp <strong>só deve ser apontado para o seu computador pessoal de trabalho</strong> de extrema confiança. Se ler a palavra &ldquo;Vincular aparelho&rdquo; para validar qualquer bônus ou descontos em computadores avulsos, pare no mesmo segundo!
        </p>
      </div>
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 7: GOLPES COM INTELIGÊNCIA ARTIFICIAL (Voz Clonada)
   ============================================================================ */
export const ChapterSeven: React.FC<ChapterSevenProps> = ({
  checklist,
  onToggleChecklist,
  securityLevel,
  securityPercent
}) => {
  const [activeSub, setActiveSub] = React.useState<'voice' | 'tech'>('voice');

  return (
    <div className="flex flex-col gap-7 leading-relaxed">
      {/* Intro IA Heading */}
      <div className="flex flex-col gap-3">
        <h3 className="font-display font-medium text-lg text-primary flex items-center gap-2 mt-2">
          <div className="bg-primary-container/20 p-1.5 rounded-xl text-primary">
            <Users className="w-5 h-5 text-primary" />
          </div>
          IA e Deepfakes: A Nova Fronteira
        </h3>
        
        <div className="relative rounded-2xl overflow-hidden aspect-16/10 shadow-lg border border-outline-variant bg-[#151c27]">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <img 
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-YRF7N-BtBD3whaI3bBdFmUpNZ7Au0LCzl-iGHIkHvKkd3Hv_3CQg_xd1MqROkCYvGnO6MNSAxArkBMval-IqeWKQryUcG28EG1AJzfUolIaBDfzgCv_-YsEYOtKz6dmCPM59sq4f5WYApjvJonoMawCJ_LW3WDVyNF13dxQ1XXFe5ZtKsBENXY5KCuXB0X4BDQaxCYaz4607pojjoVhGR1SpLDf7H2mtk3p_qXtyKXP9DGFNpLda19AJPr_w6l18XXh9TGbPnpc" 
            alt="AI and Deepfakes cybersecurity representation" 
            className="absolute inset-0 w-full h-full object-cover opacity-45 select-none"
          />
          <div className="absolute bottom-5 left-5 z-20 text-white font-display text-left">
            <p className="font-black text-sm uppercase text-amber-400 tracking-wider">Ameaça com Modelos Neurais</p>
            <p className="font-extrabold text-base sm:text-lg">Voz e Vídeo Falsificados sob Demanda</p>
          </div>
        </div>
      </div>

      {/* Selector sub sections */}
      <div className="grid grid-cols-2 gap-1.5 bg-surface-container-high p-1.5 rounded-xl border border-outline-variant text-xs font-display">
        <button
          onClick={() => setActiveSub('voice')}
          className={`py-2 px-1 rounded-lg text-center font-bold cursor-pointer transition-all ${activeSub === 'voice' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
        >
          Conversa Extra: Voz Clonada 📞
        </button>
        <button
          onClick={() => setActiveSub('tech')}
          className={`py-2 px-1 rounded-lg text-center font-bold cursor-pointer transition-all ${activeSub === 'tech' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
        >
          4 Escudos e Regras de Proteção 🛡️
        </button>
      </div>

      {/* CONVERSA EXTRA — ÁUDIO FALSO COM VOZ CLONADA POR IA */}
      {activeSub === 'voice' && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-205">
          <div className="text-xs text-on-surface-variant font-medium font-sans">
            <span className="font-bold text-on-surface">Contexto para o leitor:</span> Dona Rosa, de 65 anos, recebe uma ligação telefônica surpresa de um número de celular desconhecido. Ao atender, ouve desesperadamente o choro copioso de quem parece ser sua querida filha Camila:
          </div>

          {/* Voice Simulator box */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl max-w-md mx-auto w-full flex flex-col justify-between min-h-[350px] relative overflow-hidden font-sans">
            <div className="text-center pt-2 relative z-10 select-none">
              <span className="text-[9px] text-[#ef4444] font-black tracking-widest uppercase bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">🚨 ALERTA GOLPE DE INTELIGÊNCIA ARTIFICIAL</span>
              <h4 className="font-display font-black text-lg mt-3 text-white">Camila (VOZ CLONADA POR IA)</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Ligação via Identificador Desconhecido</p>
            </div>

            {/* Drama Transcript feed */}
            <div className="my-5 bg-slate-800 p-3.5 rounded-xl text-[11px] font-mono space-y-2.5 border border-slate-700/50 relative z-10 max-h-[170px] overflow-y-auto leading-normal">
              <div>
                <span className="text-red-400 font-bold">[&ldquo;Camila&rdquo; - IA]</span> (Crying) Mãe... mãe, pelo amor de Deus me ajuda...
              </div>
              <div>
                <span className="text-sky-450 font-bold">[Dona Rosa]</span> Camila?! Filha, o que aconteceu?! Estou preocupada!
              </div>
              <div className="border border-red-900 bg-red-950/20 p-2 rounded-lg">
                <span className="text-red-400 font-bold">[&ldquo;Camila&rdquo; - IA]</span> Mãe, eu sofri um acidente horrível... Tô no hospital... Preciso de dinheiro pra cirurgia urgente... (Choro forte)
              </div>
              <div>
                <span className="text-amber-400 font-bold">[Outra voz - Golpista]</span> Dona Rosa? Aqui é o Dr. Marcelo, do hospital. Sua filha está estável, mas precisa de uma cirurgia de emergência. O plano dela não cobre. A senhora precisa depositar R$ 5.200 agora para liberarmos o centro cirúrgico.
              </div>
              <div>
                <span className="text-sky-450 font-bold">[Dona Rosa]</span> Meu Deus! Vou transferir agora mesmo para salvar minha filha!
              </div>
              <div className="border border-amber-900 bg-amber-950/15 p-2 rounded-lg">
                <span className="text-amber-400 font-bold">[Golpista]</span> Preciso que faça um Pix urgente para a conta do hospital: <strong className="text-amber-300">Chave: hospital-emergencia@email.com</strong>. Precisa ser agora, dona Rosa. Cada minuto de vida conta.
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-400 tracking-wide">
              Estelionatos utilizam o medo extremo e o sequestro auditivo sob coação.
            </div>
          </div>

          {/* REALITY BEHIND COVERS */}
          <div className="bg-amber-50 dark:bg-amber-950/10 p-5 rounded-2xl border border-amber-200 text-xs flex flex-col gap-2">
            <h4 className="font-display font-bold text-sm text-amber-800 dark:text-amber-400">⚠️ O QUE ACONTECEU NA VERDADE:</h4>
            <div className="flex flex-col gap-2.5 text-on-surface-variant leading-relaxed">
              <p>
                A voz de Camila <strong className="text-on-surface font-bold">foi inteiramente clonada de forma computacional por Inteligência Artificial</strong>. A quadrilha coletou breves áudios normais que Camila havia compartilhado publicamente nas histórias (Stories) do seu perfil do Instagram de forma inocente.
              </p>
              <p>
                Com apenas de 10 a 15 segundos de fala limpa, <strong className="text-on-surface font-bold">softwares acessíveis de IA conseguem sintetizar o sotaque, tom e inflexões humanas</strong>, lendo textos improvisados pelo próprio golpista com extrema verossimilhança. Enquanto isso, Camila estava em casa sã e salva, sem fazer a menor ideia deste ocorrido.
              </p>
            </div>
          </div>

          {/* SINAIS DE ALERTA EM GOLPES COM IA */}
          <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 sm:p-5 border border-red-200 flex flex-col gap-3">
            <h4 className="font-display font-black text-sm text-red-700 flex items-center gap-1.5">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              🔴 SINAIS DE ALERTA EM GOLPES COM IA:
            </h4>
            <div className="flex flex-col gap-2 bg-white dark:bg-neutral-900 rounded-xl border border-red-105 p-3 text-xs leading-relaxed text-on-surface-variant">
              <p>📌 <strong>Ligação originada de número de telefone não cadastrado:</strong> Usam a desculpa rápida de que &ldquo;o aparelho oficial quebrou ou travou no acidente&rdquo;.</p>
              <p>📌 <strong>Pressão emocional massiva e drama severo:</strong> Cenas urgentes (acidentes de carro, hospitalizados ou sequestros imaginários) que exijam soluções relâmpago de capital.</p>
              <p>📌 <strong>Recusa enérgica a permitir que você encerre o telefonema:</strong> Os golpistas forçam você a se prender à linha para impedir que ligue para familiares ou confira os fatos de modo sereno.</p>
              <p>📌 <strong>Imperfeições sutis no áudio sintético:</strong> Pausas artificiais fora de contexto, ruídos robóticos de compilação ou sons excessivos de choro contínuo para abafar falas inconsistentes.</p>
            </div>
          </div>

          {/* PREVENT STEPS */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O QUE DONA ROSA DEVERIA TER FEITO:
            </h4>
            <div className="flex flex-col gap-2 text-xs leading-relaxed font-sans text-on-surface-variant">
              <p>📞 <strong className="text-on-surface">1. Desligar na hora e retornar no número legítimo cadastrado:</strong> Faça a ligação ativa e direta para a sua filha pelos canais que já possui marcados como seguros na sua agenda telefônica comum.</p>
              <p>🔑 <strong className="text-on-surface">2. Cobrar a senha de segurança privada familiar:</strong> Pergunte abertamente: &ldquo;Camila, me fale a nossa palavra de segurança secreta que combinamos?&rdquo;.</p>
              <p>❓ <strong className="text-on-surface">3. Exigir respostas para fatos triviais conhecidos:</strong> Faça uma verificação pragmática como &ldquo;Qual é o nome do animal de estimação do vizinho da esquina?&rdquo;. Algoritmos de IA integrados por criminosos fracassam em questões subjetivas imediatas.</p>
              <p>⚖️ <strong className="text-on-surface">4. Hospitais não podem negar socorro de emergência por falta de depósitos Pix imediatos:</strong> Pela legislação nacional brasileira (normativas do SUS e Código Penal), nenhum hospital realiza cobranças prévias faturadas via Pix para prosseguir com socorros de vida cruciais.</p>
              <p>📵 <strong className="text-on-surface">5. Desconfie categoricamente caso tentem reter sua atenção</strong> impedindo-o de testar a autenticidade por fora.</p>
            </div>
          </div>
        </div>
      )}

      {/* TECH ESCUDOS & INTEGRATED CHECKLIST */}
      {activeSub === 'tech' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 gap-3.5">
            <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl shadow-xs border-l-4 border-l-secondary flex gap-3.5">
              <Lock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-on-surface font-display">1. Acordo de Palavra Familiar Secreta</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Defina uma palavra lúdica e pessoal unicamente compartilhada em jantares presenciais com seus filhos para certificar quem está chamando por socorros financeiros.</p>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl shadow-xs border-l-4 border-l-secondary flex gap-3.5">
              <HelpCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-on-surface font-display">2. Questionamento Secundário Cotidiano</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Efetue perguntas íntimas sobre o cotidiano comum de forma assertiva (ex: &ldquo;De que cor pintamos o portão da garagem no final do ano passado?&rdquo;). IAs e impostores não têm acesso a essas recordações.</p>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl shadow-xs border-l-4 border-l-secondary flex gap-3.5">
              <AlertTriangle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-on-surface font-display">3. Rejeite Pânicos de Sons de Sirenes ou Desperos</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Sintetizadores maliciosos abafam de propósito falhas digitais cobrindo conversas com berros e prantos desesperadores constantes. Filtre o terror e compenetre no discernimento racional dos prazos solicitados.</p>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-neutral-900 border border-outline-variant rounded-xl shadow-xs border-l-4 border-l-secondary flex gap-3.5">
              <Video className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-on-surface font-display">4. Verificação de Sinais de Gesto Rápido</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Se realizar chamadas de vídeo, exija de imediato que a pessoa balance a mão rapidamente diante do rosto ou vire lateralmente. Modelos de Deepfakes sintéticos esborratam ou perdem o alinhamento de pele sob eixos de movimentos velozes.</p>
              </div>
            </div>
          </div>

          {/* Interactive Checklist Shield */}
          <div className="bg-primary-container/10 p-5 rounded-2xl border border-primary-container flex flex-col gap-4">
            <div className="flex items-center gap-2 text-primary">
              <CheckSquare className="w-5 h-5 text-primary" />
              <h4 className="font-display font-extrabold text-base">Checklist Proativo de Proteção</h4>
            </div>
            <p className="text-xs text-on-surface-variant">Complete estes itens para blindar sua conta, salvando seu progresso instantaneamente:</p>
            
            <div className="flex flex-col gap-3">
              {checklist.slice(0, 4).map(item => (
                <label key={item.id} className="flex items-start gap-3 cursor-pointer p-2.5 rounded-lg hover:bg-white/55 dark:hover:bg-neutral-800 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={item.completed}
                    onChange={() => onToggleChecklist(item.id)}
                    className="mt-0.5 w-[18px] h-[18px] text-primary focus:ring-primary border-outline-variant rounded-md shadow-xs flex-shrink-0 cursor-pointer"
                  />
                  <div>
                    <span className={`text-xs font-semibold text-on-surface inline-block ${item.completed ? 'line-through opacity-60' : ''}`}>
                      {item.title}
                    </span>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">{item.subtitle}</p>
                  </div>
                </label>
              ))}
            </div>
            
            <div className="pt-2 border-t border-primary/20 flex justify-between items-center text-xs">
              <span className="text-on-surface-variant font-medium">Classificação Proativa de Seguridade:</span>
              <span className={`font-bold ${securityLevel.color}`}>{securityLevel.label} ({securityPercent}%)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 8: PROTOCOLO DE RESPOSTA, COMPARATIVO DE GOLPE E FRASES DESTAQUE
   ============================================================================ */
export const ChapterEight: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed">
      {/* Protocolo Pós-Incidente */}
      <div className="flex flex-col gap-4">
        <h3 className="font-display font-medium text-lg text-on-surface flex items-center gap-2">
          <div className="bg-red-500/10 p-1.5 rounded-xl text-red-650">
            <AlertTriangle className="w-5 h-5 text-red-650" />
          </div>
          Protocolo Pós-Incidente (Fui vítima, e agora?)
        </h3>
        <p className="text-xs text-on-surface-variant">Ações de contingência relâmpago se o golpe vier a se consumar na realidade:</p>

        <div className="relative border-l-2 border-outline-variant/60 ml-3 pl-8 space-y-6">
          <div className="relative">
            <div className="absolute -left-[41px] top-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs shadow-md">1</div>
            <h4 className="font-bold text-sm text-on-surface font-display uppercase tracking-wider mb-0.5">Recuperar Seu WhatsApp</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">Desinstale e reinstale o aplicativo do WhatsApp imediatamente. Introduza o seu número e aguarde o novo código que foi enviado a você por autenticação padrão SMS do seu chip. Ao fazer isso, o perfil nos outros dispositivos clonados cairá no mesmo lapso temporal.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs shadow-md">2</div>
            <h4 className="font-bold text-sm text-on-surface font-display uppercase tracking-wider mb-0.5">Alertar Contatos Próximos</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">Publique notas de prevenção imediatas nas redes acessórias disponíveis (Instagram Stories, Facebook) ou telefone diretamente para seus parentes confiáveis para que se recusem a aceitar requisições de Pix.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs shadow-md">3</div>
            <h4 className="font-bold text-sm text-on-surface font-display uppercase tracking-wider mb-0.5">Notificar corporativo e Lavrar B.O.</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">Mande mensagem emergencial para <a href="mailto:support@whatsapp.com" className="font-bold text-primary underline">support@whatsapp.com</a> contendo no assunto &ldquo;CONTA ROUBADA - DESATIVAÇÃO&rdquo; e lavre o correspondente Boletim de Ocorrência virtual no site da Polícia Civil do seu Estado.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 bg-red-650 text-white w-8 h-8 rounded-full flex items-center justify-center font-display font-black text-xs shadow-md">4</div>
            <h4 className="font-bold text-sm text-red-600 font-display uppercase tracking-wider mb-0.5">Acionar o MED Bancário (Em até 80 dias)</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">Caso tenha ocorrido quaisquer efetivações de transferências financeiras, acione na mesma hora o <strong className="text-on-surface font-bold">Mecanismo Especial de Devolução (MED)</strong> na aba Pix do app oficial do seu banco correspondente para congelar e reaver os recursos depositados em contas receptivas laranjas.</p>
          </div>
        </div>
      </div>

      {/* RESUMO VISUAL: QUADRO COMPARATIVO */}
      <div className="flex flex-col gap-4 mt-4 bg-white dark:bg-neutral-900 border border-outline-variant p-4 sm:p-5 rounded-2.5xl shadow-xs">
        <h3 className="font-display font-black text-base text-primary uppercase tracking-wide flex items-center gap-1.5 border-b border-neutral-100 pb-3">
          <CheckSquare className="w-5 h-5 text-primary" />
          📊 RESUMO VISUAL — QUADRO COMPARATIVO
        </h3>
        <p className="text-xs text-on-surface-variant mb-1 font-sans">Consulte rapidamente a assinatura típica, o padrão linguístico e o escopo de cada estelionato cibernético:</p>

        {/* Responsive Table wrapper */}
        <div className="overflow-x-auto rounded-xl border border-outline-variant">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 dark:bg-neutral-800 text-on-surface font-display font-bold">
                <th className="p-3 border-b border-outline-variant">Golpe</th>
                <th className="p-3 border-b border-outline-variant">Frase típica do golpista</th>
                <th className="p-3 border-b border-outline-variant text-right">O que ele quer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 font-sans">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">🔄 Número clonado</td>
                <td className="p-3 text-on-surface-variant italic">&ldquo;Me informa o código que chegou por SMS&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Roubar seu WhatsApp</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">👨👩👦 Oi mãe</td>
                <td className="p-3 text-on-surface-variant italic">&ldquo;Mãe, troquei de número. Me faz um Pix?&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Pix para conta de laranja</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">🔢 Código 6 dígitos</td>
                <td className="p-3 text-on-surface-variant italic">&ldquo;Enviamos um código por engano, pode passar?&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Roubar seu WhatsApp</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">🛠️ Falso suporte</td>
                <td className="p-3 text-on-surface-variant italic">&ldquo;Sua conta será bloqueada em 24h&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Seus dados pessoais</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">🔗 Link falso</td>
                <td className="p-3 text-on-surface-variant italic">&ldquo;Clique aqui para ganhar / rastrear / pagar&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Dados do cartão / instalar vírus</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 font-semibold text-primary">🤖 Golpe com IA</td>
                <td className="p-3 text-on-surface-variant italic">(Voz clonada de filha) &ldquo;Mãe, me ajuda, tô no hospital&rdquo;</td>
                <td className="p-3 text-right font-medium text-red-750">Pix de emergência falsa</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* HIGHLIGHTED PHRASES SECTION */}
      <div className="flex flex-col gap-4 mt-4 text-left">
        <h3 className="font-display font-black text-base text-primary uppercase tracking-wide flex items-center gap-1.5">
          <Award className="w-5 h-5 text-primary" />
          📌 FRASES PARA USAR COMO DESTAQUE NO SEU DIA A DIA
        </h3>
        <p className="text-xs text-on-surface-variant font-sans">Guarde ou compartilhe estes mandamentos essenciais em canais de ajuda familiar:</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-1 font-display">
          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 1</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Se tem urgência, tem golpe. Pare. Respire. Verifique.&rdquo;</p>
          </div>

          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 2</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Código de 6 dígitos é como a chave da sua casa. Você daria pra um estranho?&rdquo;</p>
          </div>

          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 3</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Se o Pix é para o nome de outra pessoa, não faça.&rdquo;</p>
          </div>

          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 4</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Não consegue fazer chamada de vídeo? Então não é quem diz ser.&rdquo;</p>
          </div>

          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 5</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Emprego que pede dinheiro não é emprego. É golpe.&rdquo;</p>
          </div>

          <div className="bg-red-50 hover:bg-red-100 p-4 rounded-xl border border-red-200 shadow-3xs flex flex-col justify-between transition-colors">
            <span className="text-[10px] uppercase text-red-700 tracking-wider font-extrabold mb-2 block">Mandamento 6</span>
            <p className="text-sm font-bold text-red-900 leading-snug">&ldquo;Golpista tem pressa. Você não precisa ter.&rdquo;</p>
          </div>
        </div>
      </div>
    </div>
  );
};
