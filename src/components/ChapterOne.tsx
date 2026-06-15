import React from 'react';
import { PhoneCall, Video, Shield, AlertTriangle, AlertOctagon, HelpCircle, ArrowRight, UserCheck } from 'lucide-react';

interface ChapterOneProps {
  activeSub: 'c11' | 'c12';
  onChangeSub: (sub: 'c11' | 'c12') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterOne: React.FC<ChapterOneProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          Como Funciona o Sequestro de Linha?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Neste golpe, os criminosos não hackeiam o WhatsApp diretamente. Eles usam <strong className="text-on-surface font-bold">engenharia social</strong> para induzir a vítima a fornecer o código de 6 dígitos do SMS ou realizam o <strong className="text-on-surface font-bold">SIM Swapping</strong> (subornando ou enganando atendentes de operadoras para transferir o seu número de chip para um chip em posse de criminosos).
        </p>
      </div>

      {/* Tabs to toggle between dialogues */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário da conversa abaixo:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c11'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c11' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Parte 1: O Roubo da Conta (Ligação)
          </button>
          <button
            onClick={() => { onChangeSub('c12'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c12' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Parte 2: Pedido de Dinheiro (WhatsApp)
          </button>
        </div>
      </div>

      {/* CONVERSA 1.1 — LIGAÇÃO GOLPISTA */}
      {activeSub === 'c11' && (
        <div className="flex flex-col gap-6" id="conversa_1_1">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-bounce" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico</p>
              <p className="mt-1 leading-normal">A Maria anunciou um sofá para desapego na OLX. Minutos depois, ela recebe uma ligação de voz do golpista fingindo ser o Rafael, do suporte oficial das vendas...</p>
            </div>
          </div>

          {/* Voice call mockup */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl max-w-md mx-auto w-full flex flex-col justify-between min-h-[360px] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40 pointer-events-none" />

            <div className="text-center pt-2 relative z-10">
              <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">LIGAÇÃO DE VOZ ENTRANTE</span>
              <h4 className="font-display font-black text-xl mt-4 text-white">Rafael - Setor de Anúncios (FALSO)</h4>
              <p className="text-[11px] text-slate-400 mt-1">Conexão segura simulada por criminosos</p>
            </div>

            {/* Simulated conversation feed */}
            <div className="my-6 bg-slate-800/80 rounded-2xl p-4 text-xs font-mono space-y-3 border border-slate-700/50 relative z-10 max-h-[180px] overflow-y-auto">
              <div>
                <span className="text-emerald-400 font-bold">[Rafa]</span> Boa tarde, dona Maria! Do suporte do site. A senhora fez um anúncio do sofá hoje, correto?
              </div>
              <div>
                <span className="text-sky-400 font-bold">[Maria]</span> Sim, fiz sim! Do sofá azul de 3 lugares.
              </div>
              <div className="relative border border-amber-600/30 bg-amber-950/20 p-2.5 rounded-lg">
                <div className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </div>
                <span className="text-emerald-400 font-bold">[Rafa]</span> Perfeito. Para ficar visível para todos os compradores na nossa vitrine, precisamos fazer uma confirmação rápida de segurança da OLX. A senhora vai receber um código de 6 números por SMS agora. Pode me ler os números quando chegar?
                <button 
                  onClick={() => onTapHelp('code_request')}
                  className="mt-1.5 text-[10px] bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-2 rounded-md font-sans w-full block text-center uppercase tracking-wide cursor-pointer transition-all active:scale-95 shadow-md"
                >
                  ⚠️ Ver Perigo do Código (Toque aqui)
                </button>
              </div>
              <div className="relative border border-red-600/30 bg-red-950/20 p-2.5 rounded-lg">
                <span className="text-sky-400 font-bold">[Maria]</span> Ah sim, chegou o torpedo de texto. O número é <strong className="text-amber-400 underline font-bold">482-913</strong>.
                <button 
                  onClick={() => onTapHelp('maria_error')}
                  className="mt-1.5 text-[10px] bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-2 rounded-md font-sans w-full block text-center uppercase tracking-wide cursor-pointer transition-all active:scale-95 shadow-md"
                >
                  🎯 Ponto Crítico do Golpe
                </button>
              </div>
              <div>
                <span className="text-emerald-400 font-bold">[Rafa]</span> Perfeito, dona Maria! Confirmado com sucesso. Obrigado!
              </div>
            </div>

            {/* Tap Help descriptions */}
            {tapHelpId && (
              <div className="absolute bottom-[72px] left-4 right-4 bg-slate-950/95 border-2 border-red-500 p-4 rounded-xl z-20 shadow-2xl animate-in fade-in zoom-in-95 font-sans">
                {tapHelpId === 'code_request' && (
                  <div>
                    <h5 className="font-bold text-red-400 text-xs uppercase flex items-center gap-1">
                      <AlertOctagon className="w-3.5 h-3.5" /> GATILHO: Solicitação do Código
                    </h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                      A OLX ou qualquer plataforma oficial <strong>NUNCA</strong> solicita códigos temporários enviados ao seu telefone telefônico. Esse código de 6 dígitos que chegou por SMS era a <strong>ativação do próprio WhatsApp da Maria</strong> no celular do golpista!
                    </p>
                  </div>
                )}
                {tapHelpId === 'maria_error' && (
                  <div>
                    <h5 className="font-bold text-red-400 text-xs uppercase flex items-center gap-1">
                      <AlertOctagon className="w-3.5 h-3.5" /> O Erro Fatal
                    </h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                      Ao ler os 6 dígitos inteiros, Maria entregou a "chave de casa". No mesmo segundo, o WhatsApp desinstalou o aplicativo dela e abriu no celular do fraudador, sequestrando todos os contatos.
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-2 text-[9px] bg-slate-800 text-slate-300 px-2 py-1 rounded w-full block text-center font-bold"
                >
                  Fechar Alerta
                </button>
              </div>
            )}

            {/* Audio actions icons */}
            <div className="flex justify-around items-center pt-2 border-t border-slate-800/80 mt-2">
              <div className="w-9 h-9 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400">
                <Video className="w-4 h-4" />
              </div>
              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white cursor-not-allowed">
                <PhoneCall className="w-5 h-5 rotate-135" />
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400">
                <Shield className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONVERSA 1.2 — GOLPISTA PEDE DINHEIRO */}
      {activeSub === 'c12' && (
        <div className="flex flex-col gap-6" id="conversa_1_2">
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-200/50 flex gap-3 text-xs text-emerald-800 dark:text-emerald-300">
            <UserCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Extorsão</p>
              <p className="mt-1 leading-normal">Assim que clona a Maria, o golpista começa a disparar mensagens para os familiares e amigos dela. Aqui está a conversa enviada para o seu amigo João:</p>
            </div>
          </div>

          {/* WhatsApp style simulation */}
          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20 select-none">
                  M
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Maria (Conta Clonada)</h4>
                  <p className="text-[10px] text-emerald-100 opacity-90 leading-none mt-0.5">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Video className="w-4 h-4 opacity-80 cursor-not-allowed" />
                <PhoneCall className="w-4 h-4 opacity-80 cursor-not-allowed" />
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 flex flex-col gap-3 min-h-[380px] justify-end">
              
              {/* Scammer (Left) */}
              <div className="flex flex-col max-w-[85%] self-start relative">
                <div className="bg-white text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tl-none shadow-xs border border-white/10">
                  <p>Oi, João! Tudo bem?</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">14:32</p>
                </div>
              </div>

              {/* User - João (Right) */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs border border-[#d9fdd3]/20">
                  <p>Oi, Maria! Tudo ótimo. E com você?</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">14:33</p>
                </div>
              </div>

              {/* Scammer (Left) -> Red Flag 1 */}
              <div className="flex flex-col max-w-[85%] self-start relative border-l-4 border-l-amber-500 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Estou bem também! Mas estou com uma correria enorme aqui no trânsito e não estou conseguindo fazer uma transferência bancária pelo celular.</p>
                  <button 
                    onClick={() => onTapHelp('flag_rush')}
                    className="mt-2 text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA 1: "Estou correndo / Ocupado"
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">14:34</p>
                </div>
              </div>

              {/* Scammer (Left) -> Red Flag 2 & 3 */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Será que você consegue fazer um Pix de <strong className="text-red-600 font-bold">R$ 2.450,00</strong> para mim? Amanhã bem cedinho eu te devolvo com certeza, sem falta!</p>
                  <div className="mt-2 grid grid-cols-2 gap-1">
                    <button 
                      onClick={() => onTapHelp('flag_value')}
                      className="text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer text-center"
                    >
                      🚩 ALERTA 2: PIX urgente
                    </button>
                    <button 
                      onClick={() => onTapHelp('flag_tomorrow')}
                      className="text-[9px] bg-purple-600 hover:bg-purple-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer text-center"
                    >
                      🚩 ALERTA 3: Devolvo amanhã
                    </button>
                  </div>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">14:35</p>
                </div>
              </div>

              {/* User - João (Right) */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Nossa, deixa eu ver aqui se tenho esse limite. Passa o Pix.</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">14:36</p>
                </div>
              </div>

              {/* Scammer (Left) -> Red Flag 4 */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Pode transferir para essa chave Pix: <strong className="text-red-600 italic font-bold">roberto.santos@falsomail.com</strong> (no nome de Roberto Santos, meu fornecedor).</p>
                  <button 
                    onClick={() => onTapHelp('flag_third_party')}
                    className="mt-2 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center uppercase tracking-wide"
                  >
                    🎯 ALERTA CRÍTICO: Nome de Terceiro
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">14:36</p>
                </div>
              </div>
            </div>

            {/* Tap Help Container overlay */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'flag_rush' && (
                  <div>
                    <h5 className="font-bold text-xs text-amber-600 uppercase">A Escusa do Trânsito / Correria</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Os golpistas criam álibis de estar dirigindo, em reunião ou com sinal de rede fraca para que a vítima <strong>não tente telefonar por voz ou por vídeo</strong>, descobrindo o ardil instantaneamente.
                    </p>
                  </div>
                )}
                {tapHelpId === 'flag_value' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">O Pedido de Valor Alto Repentino</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Desconfie imediatamente se um amigo com quem você não fala todos os dias ou que não tem o costume de pedir dinheiro emprestado solicita quantias vultosas com urgência.
                    </p>
                  </div>
                )}
                {tapHelpId === 'flag_tomorrow' && (
                  <div>
                    <h5 className="font-bold text-xs text-purple-600 uppercase">A Promessa de Devolução Fácil</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      "Devolvo amanhã de manhã" é um gatilho de convencimento financeiro. Reduz o estresse da perda imediata e induz você a achar que o risco é zero.
                    </p>
                  </div>
                )}
                {tapHelpId === 'flag_third_party' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">A Prova Escancarada: Nome de Terceiro</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Essa é a maior pista de todas! O Pix solicitado <strong>nunca é no nome da própria Maria</strong>, mas sim no de "fornecedores", "amigos" ou contas de laranjas. Nunca envie dinheiro se a titularidade do banco de destino diferir do solicitante!
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  OK, entendi os alertas!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sinais de Alerta */}
      <div className="flex flex-col gap-4">
        <h3 className="font-display font-medium text-lg text-on-surface flex items-center gap-2">
          🔧 Como o João deveria agir?
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-100 flex gap-3">
            <div className="bg-emerald-500 text-white p-1 rounded-full h-fit flex-shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold font-display text-sm text-emerald-800">Ligar por celular normal</h4>
              <p className="text-xs text-on-surface-variant leading-normal mt-0.5">Faça uma ligação direta de chip convencional, não ligação do WhatsApp (já que o aplicativo dele está nas mãos do fraudador).</p>
            </div>
          </div>

          <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-100 flex gap-3">
            <div className="bg-emerald-500 text-white p-1 rounded-full h-fit flex-shrink-0">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold font-display text-sm text-emerald-800">Pergunta Segredo Íntima</h4>
              <p className="text-xs text-on-surface-variant leading-normal mt-0.5">Faça uma pergunta que apenas ela saberia responder (ex: "Qual o apelido de infância do nosso cachorro?", ou "O que a gente comeu no domingo passado?").</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
