import React from 'react';
import { PhoneCall, Video, Shield, AlertTriangle, AlertOctagon, HelpCircle, User, Users, Lock } from 'lucide-react';

interface ChapterTwoProps {
  activeSub: 'c21' | 'c22';
  onChangeSub: (sub: 'c21' | 'c22') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterTwo: React.FC<ChapterTwoProps> = ({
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
          <Users className="w-5 h-5 text-primary" />
          A Personificação de Familiares
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Diferente da clonagem de conta, o golpe do <strong className="text-on-surface font-bold">"Novo Número"</strong> não requer nenhum código do seu celular. O criminoso simplesmente compra um chip de telefone novo, baixa uma foto sua das redes sociais, define um apelido conhecido no perfil de WhatsApp e manda mensagens para seus pais ou filhos relatando uma mudança de aparelho.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o tipo de ataque de personificação:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c21'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c21' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 1: "Oi Mãe" (Familiar)
          </button>
          <button
            onClick={() => { onChangeSub('c22'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c22' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 2: "Oi Amigo" (Colega)
          </button>
        </div>
      </div>

      {/* CONVERSA 2.1 — OI MÃE */}
      {activeSub === 'c21' && (
        <div className="flex flex-col gap-6" id="conversa_2_1">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Dona Teresa</p>
              <p className="mt-1 leading-normal">O criminoso pega a foto de perfil do Lucas (filho da Dona Teresa) no Instagram e manda mensagem de um número temporário para o celular dela:</p>
            </div>
          </div>

          {/* WhatsApp Style Mock */}
          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* WhatsApp Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20">
                  L
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Lucas Filho (NOVO)</h4>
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
              {/* Scammer */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-amber-500 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Oi, mãe! Tudo bem? Anota aí meu número novo, o outro celular quebrou a tela e mandei de volta para consertar. Apaga o número antigo ok?</p>
                  <button 
                    onClick={() => onTapHelp('mother_number_change')}
                    className="mt-2 text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: Pedido para apagar antigo
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:02</p>
                </div>
              </div>

              {/* Teresa */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Oi querido, tudo bem. Nossa, o que aconteceu com ele? Caiu?</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">11:03</p>
                </div>
              </div>

              {/* Scammer */}
              <div className="flex flex-col max-w-[85%] self-start">
                <div className="bg-white text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tl-none shadow-xs">
                  <p>Isso, caiu no chão ontem de noite. Foi maior prejuízo.</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:04</p>
                </div>
              </div>

              {/* Scammer -> Request PIX */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Mãe, eu preciso pagar uma conta do conserto pelo PIX agora e meu limite diário desse celular novo está bloqueado pela segurança do banco. Você consegue pagar para mim no boleto ou PIX no valor de <strong className="text-red-600 font-bold">R$ 1.890,00</strong>? Te mando a chave aqui.</p>
                  <button 
                    onClick={() => onTapHelp('mother_pix_request')}
                    className="mt-2 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: Urgência e travamento banco
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:05</p>
                </div>
              </div>

              {/* Teresa */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Mando sim querido! Passa os dados de pagamento.</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">11:05</p>
                </div>
              </div>

              {/* Scammer -> Pix details */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>A chave é o CPF: <strong className="text-red-600 font-bold">489.123.858-99</strong> no nome de <strong className="text-red-700 font-black">Fernanda de Castro</strong> (é a moça da recepção técnica aqui do conserto).</p>
                  <button 
                    onClick={() => onTapHelp('mother_third_party_warning')}
                    className="mt-2 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center uppercase font-display"
                  >
                    🎯 ALERTA CRÍTICO: Nome de Terceiro!
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:06</p>
                </div>
              </div>
            </div>

            {/* Tap Help Container overlay */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'mother_number_change' && (
                  <div>
                    <h5 className="font-bold text-xs text-amber-600 uppercase">O álibi do celular quebrado</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      O pedido constante para <strong>apagar o número anterior</strong> serve para evitar que a vítima mande mensagem para a conta autêntica do Lucas, desmascarando a fraude na hora.
                    </p>
                  </div>
                )}
                {tapHelpId === 'mother_pix_request' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">Gatilho de "Bloqueio do Banco"</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      É o pretexto ideal usado por fraudadores. Eles alegam que "limites diários" estão suspensos no novo telefone devido ao cadastro recente para forçar os pais a efetuarem o Pix por eles.
                    </p>
                  </div>
                )}
                {tapHelpId === 'mother_third_party_warning' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">PIX em Nome Escrito de Terceiros</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Este é o indicador mais evidente. Mesmo com pretextos como "recepcionista da assistência" ou "conta do meu fornecedor", <strong>nunca envie dinheiro</strong> para contas bancárias de desconhecidos sem verificar a real procedência de viva voz!
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  OK, entendi os pontos de fraude!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CONVERSA 2.2 — OI AMIGO */}
      {activeSub === 'c22' && (
        <div className="flex flex-col gap-6" id="conversa_2_2">
          <div className="p-4 bg-purple-50/20 rounded-2xl border border-purple-200 flex gap-3 text-xs text-purple-800 dark:text-purple-300">
            <Users className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: O Falso Amigo</p>
              <p className="mt-1 leading-normal">O estelionatário personifica o Carlos (um colega de trabalho bem próximo da vítima) e envia uma mensagem oferecendo convite, ou informando problema no banco:</p>
            </div>
          </div>

          {/* Chat Mock */}
          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20 select-none">
                  C
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Carlos Trabalho (NOVO)</h4>
                  <p className="text-[10px] text-emerald-100 opacity-90 leading-none mt-0.5">Online</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 flex flex-col gap-3 min-h-[350px] justify-end">
              {/* Scammer */}
              <div className="flex flex-col max-w-[85%] self-start">
                <div className="bg-white text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tl-none shadow-xs">
                  <p>Fala, man! Beleza? Salva meu número novo aí, descartei aquele corporativo antigo porque estava dando muita dor de cabeça em feriados e mudei de plano.</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">15:10</p>
                </div>
              </div>

              {/* Vítima */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Epa, fala Carlos! Beleza pura. Anotado aqui, cara!</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">15:11</p>
                </div>
              </div>

              {/* Scammer -> Request borrowing money */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Cara, você consegue quebrar um galho gigantesco para mim? Estou no cartório e preciso fazer um pagamento urgente de <strong className="text-red-600 font-bold">R$ 500,00</strong> de uma taxa de certidão. Mas meu app do Bradesco está dando instabilidade.</p>
                  <button 
                    onClick={() => onTapHelp('friend_app_problem')}
                    className="mt-2 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: História plausível (Pretexto Cartório)
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">15:12</p>
                </div>
              </div>

              {/* Scammer -> Second part of request */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Se você puder passar no Pix deles para adiantar eu já te faço o Pix de volta hoje de noite assim que voltar para casa.</p>
                  <button 
                    onClick={() => onTapHelp('friend_tomorrow_promise')}
                    className="mt-2 text-[9px] bg-purple-600 hover:bg-purple-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: Reembolso rápido
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">15:13</p>
                </div>
              </div>
            </div>

            {/* Tap Help Area */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'friend_app_problem' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">Pretexto Alinhado ao Cotidiano</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Os criminosos usam mentiras altamente plausíveis, como "estou no cartório", "comprando na farmácia" ou "estou numa fila de pagamentos", de modo a simular urgência em dinheiro.
                    </p>
                  </div>
                )}
                {tapHelpId === 'friend_tomorrow_promise' && (
                  <div>
                    <h5 className="font-bold text-xs text-purple-600 uppercase">O Abuso de Confiança entre Amigos</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Se o Carlos real de fato precisasse, ele te <strong>ligaria</strong> ou aceitaria uma chamada de volta. Nunca realize depósitos para amigos baseando-se em meros chats silenciosos.
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  OK, entendi o perigo!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Como Se Bloquear */}
      <div className="flex flex-col gap-4">
        <h3 className="font-display font-bold text-lg text-on-surface">🛡️ 3 Defesas do Parente Contra o "Novo Número"</h3>
        
        <div className="space-y-3">
          <div className="bg-white border p-4 rounded-xl border-l-[6px] border-l-secondary flex gap-3 shadow-xs">
            <PhoneCall className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-secondary">Ligar para o Número Oficial Antigo</h4>
              <p className="text-xs text-on-surface-variant mt-0.5">Se o Lucas disser que mudou de celular, faça uma chamada de voz para o <strong>número antigo cadastrado na sua agenda</strong>. Se chamar e ele atender do telefone dele, o golpe cai por terra na hora.</p>
            </div>
          </div>

          <div className="bg-white border p-4 rounded-xl border-l-[6px] border-l-secondary flex gap-3 shadow-xs">
            <Video className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-secondary">Exigir uma Chamada de Vídeo Curta</h4>
              <p className="text-xs text-on-surface-variant mt-0.5">Dispare uma chamada de vídeo do WhatsApp. Golpistas sempre vão arrumar uma desculpa para não abrir a câmera (falarão que a webcam está quebrada, o sinal de rede está baixo ou estão dirigindo).</p>
            </div>
          </div>

          <div className="bg-white border p-4 rounded-xl border-l-[6px] border-l-secondary flex gap-3 shadow-xs">
            <Lock className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-secondary">Definir uma Frase ou Senha Familiar</h4>
              <p className="text-xs text-on-surface-variant mt-0.5">Combine com os seus entes queridos em almoços de família uma senha trivial de emergência (ex: "Bolo de Milho"). Se o suposto filho pedir depósitos, exija a confirmação da senha e corte o enlace imediatamente.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
