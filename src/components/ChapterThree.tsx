import React from 'react';
import { PhoneCall, Shield, AlertTriangle, AlertOctagon, HelpCircle, User, MessageSquare } from 'lucide-react';

interface ChapterThreeProps {
  activeSub: 'c31' | 'c32';
  onChangeSub: (sub: 'c31' | 'c32') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterThree: React.FC<ChapterThreeProps> = ({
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
          A Engenharia Social do Código de Verificação
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Nesta modalidade, os golpistas criam álibis cívicos ou situações cotidianas estressantes para desviar sua atenção. Eles aproveitam e induzem a vítima a ler um código que aparenta ser inofensivo, mas que na verdade é a <strong>chave de acesso master</strong> ao seu WhatsApp.
        </p>
      </div>

      {/* Tabs selector */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário do SMS Interceptado:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c31'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c31' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 1: Pesquisa Ministério da Saúde
          </button>
          <button
            onClick={() => { onChangeSub('c32'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c32' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 2: Falso Código "Por Engano"
          </button>
        </div>
      </div>

      {/* CONVERSA 3.1 — MINISTÉRIO DA SAÚDE */}
      {activeSub === 'c31' && (
        <div className="flex flex-col gap-6" id="conversa_3_1">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Dona Lúcia (58 anos)</p>
              <p className="mt-1 leading-normal">O estelionatário telefona com extrema formalidade, mimetizando atendimentos do Ministério da Saúde para simular uma pesquisa da vacina:</p>
            </div>
          </div>

          {/* Voice phone call screen */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl max-w-md mx-auto w-full flex flex-col justify-between min-h-[350px] relative overflow-hidden">
            <div className="text-center pt-2 relative z-10">
              <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">LIGAÇÃO DE VOZ ENTRANTE</span>
              <h4 className="font-display font-black text-lg mt-4 text-white">Pesquisa Ministério da Saúde (FALSO)</h4>
              <p className="text-[11px] text-slate-400 mt-1">Órgão Público Simulado</p>
            </div>

            {/* Transcript feed */}
            <div className="my-6 bg-slate-800/80 rounded-2xl p-4 text-xs font-mono space-y-3 border border-slate-700/50 relative z-10 max-h-[180px] overflow-y-auto">
              <div>
                <span className="text-emerald-400 font-bold">[Voz Out]</span> Olá, boa tarde! Falo com a senhora Lúcia? Sou da equipe estatística de vigilância do Ministério da Saúde. Estamos fazendo um censo rápido de vacinação contra a gripe e COVID em sua comarca, tudo bem?
              </div>
              <div>
                <span className="text-sky-400 font-bold">[Lúcia]</span> Opa, boa tarde. Tudo e com você? Pode perguntar, tomei todas as doses sim.
              </div>
              <div>
                <span className="text-emerald-400 font-bold">[Voz Out]</span> Excelente, dona Lúcia. O governo federal agradece seu cuidado cívico. Qual foi a última dose e mês que a senhora recebeu?
              </div>
              <div className="relative border border-amber-600/30 bg-amber-950/20 p-2.5 rounded-lg">
                <span className="text-emerald-400 font-bold">[Voz Out]</span> Ótimo, registrado no sistema. Para gerar o <strong className="text-amber-400">número de protocolo</strong> de participação do Ministério e evitar duplicidade de chamadas oficiais, mandamos um código com 6 números por SMS ao seu aparelho. Pode me ditar para ativarmos o encerramento do protocolo?
                <button 
                  onClick={() => onTapHelp('health_sms_pretext')}
                  className="mt-1.5 text-[10px] bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                >
                  ⚠️ Ver Perigo do SMS Fantasma
                </button>
              </div>
              <div className="relative border border-red-600/30 bg-[#450a0a]/30 p-2.5 rounded-lg">
                <span className="text-sky-400 font-bold">[Lúcia]</span> Ah, sim. O SMS chegou aqui com o título WhatsApp. O número é <strong className="text-red-400 font-bold underline">582-990</strong>.
                <button 
                  onClick={() => onTapHelp('health_error_fatal')}
                  className="mt-1.5 text-[10px] bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                >
                  ⚠️ Erro Prisioneiro
                </button>
              </div>
            </div>

            {/* Tap help */}
            {tapHelpId && (
              <div className="absolute bottom-16 left-4 right-4 bg-slate-950 border-2 border-red-600 p-4 rounded-xl z-20 shadow-2xl font-sans">
                {tapHelpId === 'health_sms_pretext' && (
                  <div>
                    <h5 className="font-bold text-red-400 text-xs uppercase">O Pretexto Cívico da Pesquisa</h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                      A pesquisa cívica engaja o idoso de boa índole. O criminoso age com extrema simpatia para diminuir o alerta mental da vítima. Nenhuma secretaria de saúde usa código de ativação do SMS para protocolar telefonemas!
                    </p>
                  </div>
                )}
                {tapHelpId === 'health_error_fatal' && (
                  <div>
                    <h5 className="font-bold text-red-400 text-xs uppercase">Estourando a Autenticidade</h5>
                    <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                      Dona Lúcia leu o código do WhatsApp. O sistema oficial de SMS sempre traz o cabeçalho: <strong>"Código do WhatsApp: XXX-XXX. Não compartilhe"</strong>. Preste atenção no texto que envelopa os dígitos, não apenas nos dígitos isolados!
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-2 text-[9px] bg-slate-800 text-slate-300 px-2 py-1 rounded w-full block text-center font-bold"
                >
                  Remover Alerta
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CONVERSA 3.2 — CÓDIGO POR ENGANO */}
      {activeSub === 'c32' && (
        <div className="flex flex-col gap-6" id="conversa_3_2">
          <div className="p-4 bg-purple-50/20 rounded-2xl border border-purple-200 flex gap-3 text-xs text-purple-800 dark:text-purple-300">
            <MessageSquare className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Falso Código enviado "Por Engano"</p>
              <p className="mt-1 leading-normal">Um estranho (ou perfil clonado de conhecidos) envia uma mensagem carinhosa tentando consertar um "erro de digitação":</p>
            </div>
          </div>

          {/* WhatsApp UI */}
          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* WhatsApp Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20 select-none">
                  S
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Suporte Sorteios Geta (Número Estranho)</h4>
                  <p className="text-[10px] text-emerald-100 opacity-90 leading-none">Online</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 flex flex-col gap-3 min-h-[350px] justify-end">
              {/* Scammer */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-amber-500 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Oi amigo, desculpa te incomodar! Eu acabei de cadastrar meu número em um portal de promoções de redes aqui, mas eu digitei o último dígito errado e foi o seu número sem querer.</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">10:45</p>
                </div>
              </div>

              {/* Scammer continues */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-650 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>O código de validação de 6 números acabou caindo aí no seu celular por SMS agora. Você poderia me passar para eu liberar meu cadastro aqui? Por favor, me quebra esse galho!</p>
                  <button 
                    onClick={() => onTapHelp('mistake_sms_trap')}
                    className="mt-2 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: "Enviei o código sem querer"
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">10:46</p>
                </div>
              </div>

              {/* Roberto (Vítima) */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Poxa cara, chegou mesmo. Deixa eu ver.</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">10:47</p>
                </div>
              </div>

              {/* SMS overlay simulation */}
              <div className="bg-neutral-800 text-white rounded-xl p-3 border border-neutral-700/80 shadow-md max-w-[85%] self-center flex flex-col gap-1 leading-snug">
                <span className="text-[9px] text-[#3b82f6] font-extrabold uppercase font-sans tracking-wide">MENSAGEM DE SMS (Recebida)</span>
                <p className="text-[10.5px] font-mono leading-relaxed">Código do WhatsApp: <strong className="text-amber-400 underline">331-507</strong>. NÃO COMPARTILHE esse código com ninguém por questões de segurança de dados.</p>
              </div>

              {/* Roberto (Vítima) */}
              <div className="flex flex-col max-w-[85%] self-end border-l-4 border-l-red-500 rounded-lg pr-1">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs p-3 rounded-xl rounded-tr-none shadow-xs">
                  <p>É o número <strong className="text-red-700 font-bold underline">331-507</strong>. Boa sorte lá com o sorteio!</p>
                  <button 
                    onClick={() => onTapHelp('mistake_share_fatal')}
                    className="mt-1.5 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center uppercase"
                  >
                    ⚠️ ERRO FATAL: Compartilhou SMS
                  </button>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">10:48</p>
                </div>
              </div>
            </div>

            {/* Tap help */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'mistake_sms_trap' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">A Mentira do Código "Por Engano"</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Não existe "digitar o número errado por engano" e cair o código de validação em outro celular. O criminoso iniciou a instalação do WhatsApp do Roberto em outro telefone e precisa que Roberto passe o PIN para concluir a invasão!
                    </p>
                  </div>
                )}
                {tapHelpId === 'mistake_share_fatal' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">Sequestro Instantâneo</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Assim que o Roberto digita os números no chat, o fraudador clona e assume a conta. O Roberto será imediatamente deslogado do seu próprio aparelho, necessitando de uma reinstalação emergencial.
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  OK, estou esperto!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Regra de Ouro */}
      <div className="bg-amber-500/5 border border-amber-200/50 p-5 rounded-2xl flex gap-4 leading-relaxed mt-2 shadow-xs">
        <div className="bg-red-600 text-white p-2 rounded-full h-fit flex-shrink-0">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-red-600 uppercase tracking-wider mb-1">REGRA DE OURO DA VERIFICAÇÃO</p>
          <p className="text-sm font-semibold text-on-surface leading-normal">
            Nunca repasse SMS recebidos de terceiros em hipótese alguma. Todo e qualquer SMS contendo a palavra-chave "WhatsApp" ou "Código" é estritamente pessoal e serve para proteger sua própria conta das quadrilhas virtuais.
          </p>
        </div>
      </div>
    </div>
  );
};
