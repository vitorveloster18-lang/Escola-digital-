import React from 'react';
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
  DollarSign, 
  Smartphone,
  Scan
} from 'lucide-react';

/* ============================================================================
   INTRODUÇÃO PIX: GOLPES DO PIX E BANCOS DIGITAIS
   ============================================================================ */
export const PixIntro: React.FC = () => {
  return (
    <div id="pix_intro_root" className="flex flex-col gap-8 leading-relaxed">
      {/* Intro Header */}
      <div className="p-6 bg-gradient-to-br from-amber-500/10 to-red-500/10 rounded-2xl border border-amber-100 dark:border-amber-950/30">
        <h3 className="font-display font-black text-lg text-amber-800 dark:text-amber-400 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-amber-600" />
          Pix e Bancos Digitais: O Novo Alvo
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          O Pix mudou a vida dos brasileiros. Em poucos segundos, você transfere dinheiro, paga contas e faz compras — tudo pelo celular. Mas essa facilidade e rapidez também chamaram a atenção de criminosos extremamente ágeis. Os golpes envolvendo transferências instantâneas cresceram de forma alarmante de 2025 para 2026.
        </p>
      </div>

      {/* Estatísticas de 2025/2026 para Pix */}
      <div className="flex flex-col gap-4">
        <h4 className="font-display font-bold text-lg text-on-surface flex items-center gap-2">
          <div className="bg-amber-100 dark:bg-amber-950/40 p-1.5 rounded-lg text-amber-700">
            <TrendingUp className="w-4 h-4" />
          </div>
          A Realidade das Fraudes Financeiras no Brasil
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-red-600">+35%</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Crescimento</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Dos crimes digitais financeiros no Brasil de 2024 para 2025/2026.</p>
          </div>
          
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-amber-600">R$ 4.9 Bi</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Prejuízo Pix</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Sifão total desviado de contas brasileiras em fraudes via Pix.</p>
          </div>

          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col gap-1 items-center text-center">
            <span className="font-display font-black text-2xl text-red-600">53% idosos</span>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-wide">Vítimas 50+</span>
            <p className="text-[10px] text-on-surface-variant mt-1">Das 28 milhões de vítimas anuais têm mais de 50 anos de idade.</p>
          </div>
        </div>
      </div>

      {/* O Paradoxo do Pix */}
      <div className="bg-amber-500/5 border border-amber-200/50 p-5 rounded-2xl flex gap-4 leading-relaxed shadow-xs">
        <div className="bg-amber-650 text-white p-2.5 rounded-full h-fit flex-shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-display text-xs font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1">REGRA INESQUECÍVEL DO PIX</p>
          <p className="text-sm font-semibold text-on-surface text-left">
            O Pix é extremamente seguro do ponto de vista tecnológico do Banco Central. O ponto fraco somos nós e a nossa pressa. Golpistas fabricam narrativas urgentes justamente para te impedir de checar os fatos básicos!
          </p>
        </div>
      </div>
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 1: FALSO COMPROVANTE DE PIX
   ============================================================================ */
interface ChapterOnePixProps {
  activeSub: 'c11_pix' | 'c12_pix';
  onChangeSub: (sub: 'c11_pix' | 'c12_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterOnePix: React.FC<ChapterOnePixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  const [activeComparisonTab, setActiveComparisonTab] = React.useState<'real' | 'fake'>('real');
  const [activeHighlight, setActiveHighlight] = React.useState<string | null>(null);

  const highlights = {
    header_diff: {
      real: "Cabeçalho autêntico emitido pelo aplicativo interno após a transação finalizada. Contém a indicação inequívoca 'Comprovante Pix'.",
      fake: "Cabeçalho adulterado ou que exibe 'Comprovante de AGENDAMENTO Pix'. Scammers recortam e fundem imagens para esconder que o Pix está apenas agendado ou pendente de saldo."
    },
    value_diff: {
      real: "O valor líquido foi imediatamente retirado da conta do pagador e creditado na conta do recebedor (comprovado pela notificação push instantânea do banco).",
      fake: "No falso agendamento, o valor aparece mas há uma frase estipulando que ele só será liberado no dia útil subsequente caso o saldo seja mantido."
    },
    date_diff: {
      real: "Data e hora da transação batem exatamente com o instante de confirmação, possuindo um código ID de transação padrão de 32 a 40 caracteres iniciando com a letra 'E...'.",
      fake: "Muitas vezes, comprovantes fakes montados possuem fontes desalinhadas, tamanhos desproporcionais ou datas inconsistentes com o envio real."
    }
  };

  return (
    <div className="flex flex-col gap-8 leading-relaxed">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          O que é o Falso Comprovante de Pix?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Nesta modalidade, os criminosos tentam obter bens físicos ou serviços sem efetuar nenhum pagamento. Eles usam aplicativos de celular modificados ou bots de mensagens para simular recibos idênticos aos oficiais do seu banco. Alternativamente, eles programam a transação como <span className="text-on-surface font-bold">Pix Agendado</span>, geram o comprovante legítimo de agendamento e cancelam a operação imediatamente depois.
        </p>
      </div>

      {/* COMPARAÇAO INTERATIVA REAL VS FALSO */}
      <div className="flex flex-col gap-4 border border-outline-variant rounded-2xl p-4 sm:p-5 bg-white dark:bg-neutral-900 shadow-sm">
        <div className="flex flex-col gap-1.5">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">Recurso do Designer</span>
          <h4 className="font-display font-black text-base text-on-surface">📊 COMPARAÇÃO VISUAL: EXTRATO VS COMPROVANTE</h4>
          <p className="text-xs text-on-surface-variant">Selecione as abas e toque nos pontos destacados para saber as diferenças cruciais de segurança:</p>
        </div>

        {/* Inner Tab bar for comparison */}
        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 border border-outline-variant text-xs font-display">
          <button
            onClick={() => { setActiveComparisonTab('real'); setActiveHighlight(null); }}
            className={`flex-1 py-2 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${activeComparisonTab === 'real' ? 'bg-emerald-500 text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            💚 Comprovante REAL (Efetivado)
          </button>
          <button
            onClick={() => { setActiveComparisonTab('fake'); setActiveHighlight(null); }}
            className={`flex-1 py-2 px-1 text-center font-bold rounded-lg cursor-pointer transition-all ${activeComparisonTab === 'fake' ? 'bg-red-500 text-white shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            💔 Comprovante FALSO (Agendado/Editado)
          </button>
        </div>

        {/* Receipt Visual Simulator Card */}
        <div className="border border-outline-variant bg-[#FAFAFA] dark:bg-neutral-950 rounded-2xl p-5 max-w-xs mx-auto w-full font-sans relative shadow-sm overflow-hidden text-neutral-800 dark:text-neutral-200">
          <div className="text-center border-b border-neutral-205/60 pb-3 mb-4 select-none">
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-0.5">Comprovante de Transação</span>
            
            {activeComparisonTab === 'real' ? (
              <span className="text-xs font-extrabold bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full border border-emerald-500/20 inline-block">
                ✓ Pix Enviado com Sucesso
              </span>
            ) : (
              <span className="text-xs font-extrabold bg-amber-500/10 text-amber-600 px-3 py-1 rounded-full border border-amber-500/20 inline-block">
                ⚠ AGENDAMENTO DE PIX
              </span>
            )}
          </div>

          <div className="space-y-4 text-xs">
            {/* Field 1: Header */}
            <div 
              onClick={() => setActiveHighlight('header_diff')}
              className={`p-2 rounded-lg border cursor-pointer transition-all ${activeHighlight === 'header_diff' ? 'bg-primary/10 border-primary scale-102' : 'border-dashed border-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}
            >
              <div className="flex justify-between items-center text-[10px] text-neutral-450 uppercase font-bold">
                <span>Tipo de Serviço</span>
                <span className="text-primary font-black text-[9px] animate-pulse">📝 VER COMPARATIVO</span>
              </div>
              <p className="font-extrabold text-sm mt-0.5">
                {activeComparisonTab === 'real' ? 'Transferência Instantânea Pix' : 'Pix Agendado (Não Garantido)'}
              </p>
            </div>

            {/* Field 2: Value */}
            <div 
              onClick={() => setActiveHighlight('value_diff')}
              className={`p-2 rounded-lg border cursor-pointer transition-all ${activeHighlight === 'value_diff' ? 'bg-primary/10 border-primary scale-102' : 'border-dashed border-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}
            >
              <div className="flex justify-between items-center text-[10px] text-neutral-450 uppercase font-bold">
                <span>Valor Enviado</span>
                <span className="text-primary font-black text-[9px]">📝 VER COMPARATIVO</span>
              </div>
              <p className="font-black text-lg text-emerald-600 mt-0.5">R$ 1.500,00</p>
              {activeComparisonTab === 'fake' && (
                <p className="text-[9px] text-amber-600 font-bold mt-1 leading-normal">
                  *Atenção: Esta parcela será debitada no dia seguinte se houver saldo suficiente na conta.
                </p>
              )}
            </div>

            {/* Field 3: Date / ID */}
            <div 
              onClick={() => setActiveHighlight('date_diff')}
              className={`p-2 rounded-lg border cursor-pointer transition-all ${activeHighlight === 'date_diff' ? 'bg-primary/10 border-primary scale-102' : 'border-dashed border-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}
            >
              <div className="flex justify-between items-center text-[10px] text-neutral-450 uppercase font-bold">
                <span>Data de Validação / ID</span>
                <span className="text-primary font-black text-[9px]">📝 VER COMPARATIVO</span>
              </div>
              <p className="font-semibold text-[11px] mt-0.5">
                {activeComparisonTab === 'real' ? '12 de Fevereiro de 2026 - 14:15:32' : 'Agendado para: 13 de Fevereiro de 2026'}
              </p>
              <p className="text-[9px] font-mono text-neutral-400 truncate mt-0.5">
                {activeComparisonTab === 'real' ? 'ID: E2026021214154483759929B9C180' : 'ID: AG-9311029471192A000'}
              </p>
            </div>
          </div>

          {/* Explanation Area inside Simulator */}
          {activeHighlight && (
            <div className="mt-4 p-3 bg-white dark:bg-neutral-900 border-t-2 border-primary text-xs rounded-lg animate-in slide-in-from-bottom shadow-md text-on-surface-variant leading-relaxed">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-primary font-display text-[10px] uppercase">Análise de Segurança</span>
                <button onClick={() => setActiveHighlight(null)} className="text-[9px] text-neutral-400 font-bold uppercase">Fechar</button>
              </div>
              <p className="text-[11px] font-medium leading-normal">
                {activeComparisonTab === 'real' ? highlights[activeHighlight as keyof typeof highlights].real : highlights[activeHighlight as keyof typeof highlights].fake}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tabs to toggle between dialogues */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário da conversa simulada Pix:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c11_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c11_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Cenário 1: Carlos & Sofa Venda
          </button>
          <button
            onClick={() => { onChangeSub('c12_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c12_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Cenário 2: Juliana & Loja Online
          </button>
        </div>
      </div>

      {/* CONVERSA 1.1 — CARLOS (O PIN COM GOLPISTA PIX) */}
      {activeSub === 'c11_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Contexto de Fraude</p>
              <p className="mt-1 leading-normal">Carlos anunciou um sofá usado na OLX por R$ 1.500. Um comprador aparentando interesse excessivo entra em contato no WhatsApp com muita urgência para fechar negócio hoje mesmo...</p>
            </div>
          </div>

          {/* WhatsApp visual style */}
          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20">
                  G
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Gerson OLX Compras (FALSO)</h4>
                  <p className="text-[10px] text-emerald-100 opacity-90 leading-none mt-0.5">Online</p>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="p-4 flex flex-col gap-3 min-h-[380px] justify-end">
              {/* Scammer */}
              <div className="flex flex-col max-w-[85%] self-start">
                <div className="bg-white text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tl-none shadow-xs">
                  <p>Cara, amei o sofá! Vou fechar a compra agora mesmo. Pode me passar sua chave Pix que vou mandar o pagamento integral.</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">16:10</p>
                </div>
              </div>

              {/* Carlos */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Show de bola! A chave Pix é o meu celular celular: 11988887766. Nome: Carlos Augusto.</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">16:11</p>
                </div>
              </div>

              {/* Scammer -> Pix agendado screenshot */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-amber-500 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Prontinho! Pix realizado de R$ 1.500 no capricho. Olha o comprovante aí no print anexo:</p>
                  
                  {/* Fake Receipt inline graphic block */}
                  <div className="my-2 p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[9px] font-mono leading-tight border border-amber-300/60 relative">
                    <span className="text-[8px] bg-amber-500/20 text-amber-500 font-extrabold px-1 rounded absolute top-1.5 right-1.5 uppercase">AGENDADO</span>
                    <p className="font-bold text-neutral-600 uppercase border-b pb-1 mb-1">🏦 Banco do Golpista</p>
                    <p>✔ Pix Agendado sob Termos</p>
                    <p>Valor: <strong className="text-emerald-600">R$ 1.500,00</strong></p>
                    <p>Data Débito: <span className="underline">Amanhã 13/02/2026</span></p>
                  </div>

                  <button 
                    onClick={() => onTapHelp('c11_scheduled_proof')}
                    className="mt-1.5 text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: "Pix Agendado"
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">16:12</p>
                </div>
              </div>

              {/* Scammer -> Push to deliver */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-650 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Cara, eu já mandei o motorista do Uber Flash buscar o sofá aí na sua casa. Ele já tá chegando na sua rua, deve estar aí em 3 minutos. Pode entregar o sofá pra ele que eu tô corrido com a mudança aqui, beleza?</p>
                  <button 
                    onClick={() => onTapHelp('c11_rush_deliver')}
                    className="mt-1.5 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center uppercase tracking-wide"
                  >
                    🎯 ALERTA CRÍTICO: Motorista vindo
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">16:13</p>
                </div>
              </div>
            </div>

            {/* Tap help pop */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 dark:border-neutral-805 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'c11_scheduled_proof' && (
                  <div>
                    <h5 className="font-bold text-xs text-amber-600 uppercase">O Truque do Pix Agendado</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      O pagador agenda o Pix para o dia seguinte, gerando um comprovante muito parecido com o comum. Logo após enviar a imagem, <strong className="text-on-surface font-bold">ele entra no app do banco e cancela o agendamento</strong>. O dinheiro nunca entrará na conta do Carlos de fato!
                    </p>
                  </div>
                )}
                {tapHelpId === 'c11_rush_deliver' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">O Motorista de Aplicativo como Isca</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Os golpistas pagam motoristas autônomos legítimos de moto ou carro (como Uber Flash ou Lalamove) para irem buscar o objeto sem aparecerem pessoalmente. Uma vez que você entrega o móvel, jogo acabado — você perdeu o bem e o dinheiro.
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  Entendi a cilada!
                </button>
              </div>
            )}
          </div>

          {/* O que fazer */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 justify-start">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
              O QUE CARLOS DEVERIA TER FEITO:
            </h4>
            <div className="flex flex-col gap-2 text-xs leading-relaxed text-on-surface-variant text-left">
              <p>📱 <strong className="text-on-surface">1. Abrir o aplicativo do próprio banco e verificar o saldo:</strong> Nunca dependa da captura de tela (print) do comprador. Abra seu extrato bancário oficial e verifique se há o crédito compensado.</p>
              <p>🚫 <strong className="text-on-surface">2. Jamais aceitar comprovante com inscrição &ldquo;Agendado&rdquo;:</strong> Pix agendado não é Pix feito. Só entregue o item após a liquidação do Pix em tempo real.</p>
              <p>🚗 <strong className="text-on-surface">3. Deter a retirada do motorista:</strong> Diga ao motorista do aplicativo para aguardar ou reporte que o pagamento falhou. O motorista também é vítima, sendo manipulado como transportador.</p>
            </div>
          </div>
        </div>
      )}

      {/* CONVERSA 1.2 — JULIANA & DESIGN SHOES */}
      {activeSub === 'c12_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-200/50 flex gap-3 text-xs text-emerald-800 dark:text-emerald-300">
            <CheckSquare className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Juliana Vendas</p>
              <p className="mt-1 leading-normal">Juliana gerencia sua pequena loja de sapatos no Instagram. Ela recebe um comprovante de um cliente, mas desconfia sutilmente por não ouvir a costumeira notificação de cobrança do banco dela...</p>
            </div>
          </div>

          <div className="bg-[#efeae2] rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full">
            {/* Header */}
            <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-neutral-300 text-[#075e54] font-black flex items-center justify-center font-display text-sm overflow-hidden border border-white/20 select-none">
                  F
                </div>
                <div>
                  <h4 className="font-bold text-xs leading-tight">Flávia Sapatos Cliente</h4>
                  <p className="text-[10px] text-emerald-100 opacity-90 leading-none">Online</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-4 flex flex-col gap-3 min-h-[350px] justify-end">
              {/* Client */}
              <div className="flex flex-col max-w-[85%] self-start">
                <div className="bg-white text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tl-none shadow-xs">
                  <p>Oi Juliana! Acabei de fazer a compra do scarpin Bege. Segue o comprovante de pagamento Pix de R$ 380,00. Pode postar nos correios hoje por favor?</p>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:15</p>
                </div>
              </div>

              {/* Fake proof snippet */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-red-600 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <div className="my-1.5 p-2 bg-neutral-100 dark:bg-neutral-850 rounded-lg text-[9px] font-mono leading-tight border border-red-300/60 text-neutral-800">
                    <p className="font-bold border-b border-neutral-300 pb-1 mb-1">🏦 Banco Fake S.A.</p>
                    <p className="text-red-650">Comprovante de Envio</p>
                    <p>Valor Enviado: <strong>R$ 380,00</strong></p>
                    <p>Favorecido: JULIANA CALCADOS</p>
                    <p className="text-[8px] text-neutral-450 mt-1">*Arte de comprovante editada digitalmente por aplicativo de templates fake.</p>
                  </div>
                  <button 
                    onClick={() => onTapHelp('c12_edited_proof')}
                    className="mt-1.5 text-[9px] bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: Comprovante Forjado
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:16</p>
                </div>
              </div>

              {/* Juliana */}
              <div className="flex flex-col max-w-[85%] self-end">
                <div className="bg-[#d9fdd3] text-neutral-800 text-xs px-3 py-2 rounded-xl rounded-tr-none shadow-xs">
                  <p>Olá Flávia! Obrigado pela compra. Estou verificando aqui meu aplicativo bancário para confirmar a transação mas o dinheiro ainda não caiu. Você pode aguardar alguns instantes?</p>
                  <p className="text-[10px] text-neutral-500 text-right mt-1">11:18</p>
                </div>
              </div>

              {/* Client Scammer -> Pressure */}
              <div className="flex flex-col max-w-[85%] self-start border-l-4 border-l-amber-500 rounded-lg pl-1">
                <div className="bg-white text-neutral-800 text-xs p-3 rounded-xl rounded-tl-none shadow-xs">
                  <p>Ué, como assim? Meu aplicativo debitou na hora! Olha o extrato ali. Deve ser instabilidade do seu banco. Corre lá pra postar que a agência dos correios de vocês fecha em meia hora e eu preciso disso para um casamento amanhã de manhã!</p>
                  <button 
                    onClick={() => onTapHelp('c12_client_pressure')}
                    className="mt-1.5 text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-1.5 rounded cursor-pointer w-full text-center"
                  >
                    🚩 ALERTA: Pressão e urgência
                  </button>
                  <p className="text-[10px] text-neutral-400 text-right mt-1">11:19</p>
                </div>
              </div>
            </div>

            {/* Tap help */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-205 dark:bg-neutral-900 dark:border-neutral-800 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                {tapHelpId === 'c12_edited_proof' && (
                  <div>
                    <h5 className="font-bold text-xs text-red-600 uppercase">Comprovantes Editados Facilmente</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Existem canais de bate-papo no Telegram e aplicativos Android gratuitos específicos que geram fotos falsas de comprovantes Pix de qualquer banco em menos de 10 segundos! Eles se parecem com os reais de forma idêntica, mas as fontes das letras são desalinhadas.
                    </p>
                  </div>
                )}
                {tapHelpId === 'c12_client_pressure' && (
                  <div>
                    <h5 className="font-bold text-xs text-amber-600 uppercase">Gatilho da Pressão Emocional</h5>
                    <p className="text-xs text-on-surface-variant mt-1">
                      O álibi do "casamento de amanhã" e o limite de fechamento dos correios servem para que a Juliana fique assustada e corra para postar a encomenda com antecedência, ignorando a ausência do depósito real em seu extrato.
                    </p>
                  </div>
                )}
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display"
                >
                  Continuar alerta!
                </button>
              </div>
            )}
          </div>

          {/* Sinais de Defesa */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              Saber se Defender:
            </h4>
            <div className="flex flex-col gap-2 text-xs leading-relaxed text-on-surface-variant text-left font-sans">
              <p>📳 <strong className="text-on-surface">1. Habilitar notificações push por SMS ou canais internos:</strong> Certifique-se de que o aplicativo do seu banco tenha permissão de enviar alertas de toda transação que adentrar na sua conta.</p>
              <p>🏦 <strong className="text-on-surface">2. O extrato bancário manda:</strong> Só faça embalagem ou envie produtos aos compradores após o saldo ser consolidado e refletido de forma idônea no extrato de conta corrente.</p>
              <p>🙅 <strong className="text-on-surface">3. Rejeite pressões:</strong> Clientes honestos entendem perfeitamente que lojistas e autônomos necessitam de confirmar transações para garantir sua integridade financeira.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 2: QR CODE FALSO
   ============================================================================ */
interface ChapterTwoPixProps {
  activeSub: 'c21_pix' | 'c22_pix';
  onChangeSub: (sub: 'c21_pix' | 'c22_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterTwoPix: React.FC<ChapterTwoPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2 text-left">
          <Scan className="w-5 h-5 text-primary" />
          A Fraude do QR Code Adulterado
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed text-left">
          Nesse golpe, os criminosos exploram a nossa confiança visual em códigos QR impressos ou digitais. Na versão <span className="font-bold text-on-surface">física</span>, eles colam adesivos por cima dos QR codes originais em restaurantes, lanchonetes ou feiras livres. Na versão <span className="font-bold text-on-surface">digital</span>, enviam faturas fraudulentas de companhias de luz, telefone ou internet via PDF fingindo ser a empresa legítima.
        </p>
      </div>

      {/* Visual representation card of physical QR Code tampering */}
      <div className="p-5 border border-outline-variant bg-amber-500/5 rounded-2xl flex flex-col gap-3 text-left">
        <h4 className="font-display font-black text-sm text-amber-800 dark:text-amber-400 flex items-center gap-1.5 justify-start">
          <AlertOctagon className="w-5 h-5 text-amber-600" />
          ⚠ IDENTIFICANDO FÍSICAMENTE: O TRUQUE DO ADESIVO
        </h4>
        <p className="text-xs text-on-surface-variant">
          Em estabelecimentos físicos movimentados, criminosos colam sutilmente um adesivo sutil com outro QR Code por cima da placa original de acrílico ou de papelão do caixa. Ao escanear, o pagamento vai direto para o laranja do bando.
        </p>
        
        {/* Simple tactile vector graphic simulation */}
        <div className="mt-2 bg-white dark:bg-neutral-900 border p-4 rounded-xl flex items-center justify-between gap-4 max-w-sm mx-auto w-full">
          <div className="relative w-20 h-20 bg-neutral-200 rounded flex items-center justify-center border-2 border-neutral-400">
            <Scan className="w-14 h-14 text-neutral-500" />
            <div className="absolute top-1.5 left-1.5 w-16 h-16 bg-red-500/20 rounded border border-red-500 flex items-center justify-center select-none cursor-pointer hover:bg-red-500/40 transition-colors">
              <span className="text-[7.5px] font-black text-red-700 uppercase bg-white px-1 rounded shadow-xs rotate-12">ADESIVO GOLPE</span>
            </div>
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-on-surface">Como Evitar:</p>
            <p className="text-on-surface-variant text-[11px] mt-0.5 leading-normal">Passe o dedo indicador por cima da placa antes de escanear. Sinta se há relevo ou se um adesivo sutil foi colocado sobre a folha impressa original!</p>
          </div>
        </div>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário do QR Code Falso:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c21_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c21_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 1: Marcos no Restaurante
          </button>
          <button
            onClick={() => { onChangeSub('c22_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all ${activeSub === 'c22_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 2: Lúcia e Falsa Fatura
          </button>
        </div>
      </div>

      {/* cenário 1: Marcos no Restaurante */}
      {activeSub === 'c21_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-bounce-slow" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Marcos e a Conta</p>
              <p className="mt-1 leading-normal">Marcos foi almoçar e resolveu pagar de forma prática escaneando o QR Code Pix impresso naquele expositor de acrílico deixado sobre a sua mesa no restaurante...</p>
            </div>
          </div>

          {/* Simple device scanner view */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl max-w-sm mx-auto w-full flex flex-col justify-between min-h-[350px] relative overflow-hidden font-sans">
            <div className="text-center pt-2 select-none">
              <span className="text-[10px] text-emerald-450 font-bold tracking-widest uppercase bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">📱 PAY SCANNER DE CELULAR</span>
              <h4 className="font-display font-black text-base mt-3 text-white">Análise da Chave Pix QR Code</h4>
            </div>

            {/* Simulated Phone payment screen */}
            <div className="my-5 bg-slate-800 p-4 rounded-xl text-xs space-y-3.5 border border-slate-700 relative z-10 font-sans text-left">
              <p className="font-bold text-[10.5px] uppercase tracking-wider text-neutral-400">Dados do Recebedor:</p>
              
              <div className="border border-red-600/35 bg-red-950/20 p-2 rounded-lg">
                <span className="text-red-400 font-bold">Favorecido / Banco de Destino:</span>
                <p className="text-white font-extrabold text-sm font-display mt-0.5">José Roberto Silveira (Pessoa Física)</p>
                <p className="text-[10px] text-red-300">Instituição: Banco Laranja S.A.</p>
                
                <button 
                  onClick={() => onTapHelp('c21_scanned_recipient')}
                  className="mt-2 text-[9px] bg-red-650 hover:bg-red-500 text-white font-black py-1 px-2 rounded font-sans w-full block text-center uppercase tracking-wide cursor-pointer transition-all active:scale-95 shadow-md"
                >
                  ⚠️ Alerta de Recebedor Pessoa Física
                </button>
              </div>

              <div>
                <span className="text-sky-400 font-bold">Valor da Operação:</span>
                <p className="text-white font-bold text-sm">R$ 87,40 (Almoço individual)</p>
              </div>
            </div>

            {/* Tap help pop */}
            {tapHelpId && (
              <div className="absolute inset-x-4 bottom-5 bg-slate-950/95 border-2 border-red-500 p-4 rounded-xl z-20 shadow-2xl animate-in zoom-in-95">
                <h5 className="font-bold text-red-400 text-xs uppercase flex items-center gap-1 justify-start">
                  <AlertOctagon className="w-4 h-4" /> Favorecido Divergente
                </h5>
                <p className="text-[11px] text-slate-350 mt-1 leading-normal text-left">
                  Esta é a trava mestre essencial! Marcos está pagando uma refeição em um restaurante de nome &ldquo;Sabor e Tempero&rdquo;. Mas o dinheiro do Pix está direcionado para o CPF de <strong className="text-white">José Roberto Silveira</strong>. Nunca pague sem conferir o destinatário! Se o estabelecimento é PJ, o favorecido deve conter a Razão Social ou CNPJ correspondente.
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-2 text-[9px] bg-slate-800 text-slate-300 px-2 py-1 rounded w-full block text-center font-bold cursor-pointer"
                >
                  Confirmado!
                </button>
              </div>
            )}
          </div>

          {/* O que Marcos deve fazer */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              COMO MARCOS EVITA O PREJUÍZO:
            </h4>
            <div className="flex flex-col gap-2 text-xs leading-relaxed text-on-surface-variant text-left font-sans">
              <p>👁 <strong className="text-on-surface">1. Sempre conferir a Tela de Confirmação do Banco:</strong> Antes de digitar sua senha ou concluir com a biometria, dedique 3 segundos inteiros para conferir os dados exatos do destinatário.</p>
              <p>🏬 <strong className="text-on-surface">2. Questionar o gerente do Caixa:</strong> Chame o garçon ou vá diretamente ao balcão de atendimento e indague: &ldquo;A conta Pix do restaurante está em nome de José Roberto Silveira Pessoa Física?&rdquo;.</p>
              <p>👆 <strong className="text-on-surface">3. Inspeção visual física:</strong> Sinta a folha de pagamento para ver se não há sobreposição de etiquetas com códigos clonados sobre ela.</p>
            </div>
          </div>
        </div>
      )}

      {/* Cenário 2: Lucia Fatura de Internet */}
      {activeSub === 'c22_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-emerald-800 dark:text-emerald-300">
            <CheckSquare className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Cenário Clínico: Lúcia e a Internet</p>
              <p className="mt-1 leading-normal">Lúcia adora ler e usar a internet dela. Ela recebe um e-mail sutil do provedor avisando sobre atraso no boleto e facilitando para pagar com QR Code Pix...</p>
            </div>
          </div>

          {/* E-mail simulator style */}
          <div className="bg-white rounded-3xl border border-neutral-300 dark:border-neutral-800/50 overflow-hidden shadow-lg flex flex-col font-sans max-w-md mx-auto w-full text-left">
            {/* Mail view Header */}
            <div className="bg-neutral-100 dark:bg-neutral-800 text-on-surface px-4 py-3 flex items-start gap-2.5 border-b shadow-2xs">
              <div className="bg-neutral-300 text-white w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-xs">M</div>
              <div className="flex-1 text-xs">
                <p><strong>De:</strong> equipe-atendimento-fatura@claro-faturamento-urgente.com (FALSO)</p>
                <p className="text-neutral-500"><strong>Para:</strong> lucia.silva@email.com</p>
                <p className="text-[10px] text-neutral-450 mt-1">Hoje, 09:20</p>
              </div>
            </div>

            {/* Mail Body view */}
            <div className="p-4 flex flex-col gap-3 min-h-[320px] text-xs">
              <span className="bg-red-500/15 text-red-600 font-extrabold px-2.5 py-1 rounded w-fit text-[9px] uppercase tracking-wider mb-2">⚠ AVISO DE ATENÇÃO URGENTE: BLOQUEIO IMINENTE</span>
              
              <p className="text-neutral-800 font-medium">Prezado Cliente,</p>
              <p className="text-neutral-600 leading-normal">Identificamos em nossa plataforma de serviços o atraso da sua parcela de assinatura de internet referente ao mês vigente. Para evitar a suspensão do sinal nas próximas 12 horas, realize a liquidação eletrônica da fatura facilitada via QR Code Pix abaixo:</p>

              {/* simulated PDF attachment or QR code with red arrows */}
              <div className="border border-red-500/30 bg-red-55/40 p-3 rounded-xl flex items-center gap-3.5 mt-2">
                <div className="w-16 h-16 bg-neutral-100 p-1 rounded border flex items-center justify-center">
                  <Scan className="w-12 h-12 text-neutral-600" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <strong className="text-[11px] text-red-750 block">QR Code Pix para Liquidação:</strong>
                  <span className="text-[10px] bg-red-600 text-white font-bold py-1 px-2 rounded block text-center mt-1.5 cursor-pointer hover:bg-red-700 transition-colors" onClick={() => onTapHelp('c22_fake_email_billing')}>
                    ⚠ Inspecionar Fraude do Boleto
                  </span>
                </div>
              </div>
              
              <p className="text-[10px] text-neutral-400 mt-2">Atenciosamente, Atendimento Central Técnico de Clientes.</p>
            </div>

            {/* Tap help */}
            {tapHelpId && (
              <div className="p-4 bg-white border-t border-neutral-200 dark:bg-neutral-900 animate-in slide-in-from-bottom border-l-4 border-l-red-500">
                <h5 className="font-bold text-xs text-red-650 uppercase flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-red-600" /> Domínio Falso e PDF Editado
                </h5>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                  Scammers registram e-mails parecidos como <strong className="text-on-surface font-black">&ldquo;claro-faturamento-urgente.com&rdquo;</strong> para enganar a Lúcia. O PDF anexo redireciona o Pix para o CNPJ de uma empresa fantasma (laranja) aberta temporariamente por criminosos. A Claro, Vivo ou Tim de verdade nunca enviam faturas sob chantagens de bloqueio em 12 horas sem notificação prévia de 15 dias!
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[10px] bg-neutral-100 dark:bg-neutral-800 text-on-surface hover:bg-neutral-200 py-1.5 rounded-lg w-full font-bold font-display cursor-pointer"
                >
                  OK, entendi o risco do boleto!
                </button>
              </div>
            )}
          </div>

          {/* Proteção */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O PROTOCOLO DE DEFESA DE LÚCIA:
            </h4>
            <div className="flex flex-col gap-2 text-xs leading-relaxed text-on-surface-variant font-sans">
              <p>🌐 <strong className="text-on-surface">1. Ignorar links em e-mails e acessar o site oficial do provedor:</strong> Entre diretamente no site oficial ou aplicativo do provedor (ex: aplicativo &ldquo;Minha Claro&rdquo;, &ldquo;Meu Vivo&rdquo;) para baixar e verificar as faturas legítimas.</p>
              <p>🏢 <strong className="text-on-surface">2. CNPJ de grandes empresas na tela de Pix:</strong> Ao escanear, o favorecido correspondente deve ser exatamente a Razão Social da Operadora relevante (ex: &ldquo;Claro Telecom S.A.&rdquo;, &ldquo;Telefônica Brasil S.A.&rdquo;), e nunca nomes de microempresas (ME, Ltda) desconhecidas.</p>
              <p>🛡 <strong className="text-on-surface">3. Banco Central e DDA:</strong> Ative a modalidade de <strong className="text-on-surface">Débito Direto Autorizado (DDA)</strong> em seu aplicativo do banco. Ele lista todos os boletos autênticos registrados legitimamente em seu CPF, impossibilitando pagar boletos frios clandestinos.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 3: FALSO FUNCIONÁRIO DO BANCO
   ============================================================================ */
interface ChapterThreePixProps {
  activeSub: 'c31_pix' | 'c32_pix';
  onChangeSub: (sub: 'c31_pix' | 'c32_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterThreePix: React.FC<ChapterThreePixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-primary" />
          O que é a Fraude do Falso Funcionário de Banco?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Criminosos entram em contato se passando por funcionários do seu banco, alegando que sua conta foi invadida ou que há um problema crítico de segurança. Sob o pretexto de urgência e pânico, eles pedem para você realizar um procedimento como uma transferência "teste" ou ler um QR Code para "regularizar" a situação. Apesar do susto, <strong className="text-on-surface font-sans">bancos nunca solicitam senhas ou que você faça transferências para solucionar problemas</strong>.
        </p>
      </div>

      {/* Como funciona */}
      <div className="p-5 border border-outline-variant bg-amber-500/5 rounded-2xl flex flex-col gap-3">
        <h4 className="font-display font-black text-sm text-amber-800 dark:text-amber-400 flex items-center gap-1.5 justify-start">
          <AlertOctagon className="w-5 h-5 text-amber-600 animate-pulse" />
          COMO FUNCIONA O PROTOCOLO GOLPISTA (SPOOFING):
        </h4>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          A vítima recebe uma ligação com identificador adulterado (aparece o nome real do banco no visor). O falso analista avisa sobre compras suspeitas em andamento. Para "bloquear", instruem a ler um QR Code recebido via WhatsApp ou efetuar um "Pix de segurança". A realidade: o QR Code na verdade autoriza pagamentos massivos em favor de contas laranjas.
        </p>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário do Falso Funcionário:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c31_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c31_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 1: Dona Helena (Ligação)
          </button>
          <button
            onClick={() => { onChangeSub('c32_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c32_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 2: Roberto (WhatsApp)
          </button>
        </div>
      </div>

      {/* Versão 1: Dona Helena */}
      {activeSub === 'c31_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Contexto de Análise</p>
              <p className="mt-1 leading-normal">Dona Helena, de 63 anos, recebe uma ligação de voz urgente. No identificador do celular, graças à tecnologia de clonagem de identidade (spoofing), aparece escrito: <strong>"Nubank"</strong>.</p>
            </div>
          </div>

          {/* Phone call simulator UI */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl max-w-sm mx-auto w-full flex flex-col justify-between min-h-[380px] relative overflow-hidden font-sans">
            <div className="text-center pt-2">
              <span className="text-[10px] text-red-400 font-bold tracking-widest uppercase bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">📞 EM LIGAÇÃO DE VOZ</span>
              <h4 className="font-display font-black text-2xl mt-4 text-white">Pr. Nubank</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">Goiânia - GO • Verificado via Spoofing 🔒</p>
            </div>

            {/* Transcript simulation */}
            <div className="my-5 bg-slate-800/80 p-4 rounded-xl text-xs space-y-3 border border-slate-705 text-left leading-relaxed">
              <p><strong className="text-red-400">Golpista:</strong> "Boa tarde, dona Helena. Aqui é o André, do setor de segurança do Nubank. A senhora tem um minutinho? É urgente."</p>
              <p><strong className="text-emerald-400">Dona Helena:</strong> "Sim, o que aconteceu?"</p>
              <p><strong className="text-red-400">Golpista:</strong> "Dona Helena, nosso sistema detectou uma tentativa de compra no valor de R$ 3.200 no seu cartão, em uma loja de São Paulo. A senhora reconhece essa compra?"</p>
              <p><strong className="text-emerald-400">Dona Helena:</strong> "Não! Eu não fiz compra nenhuma!"</p>
              <p><strong className="text-red-400">Golpista:</strong> "Fico feliz que a senhora nos alertou. Estamos bloqueando a transação agora. Mas, para confirmar que é realmente a senhora e garantir a segurança, preciso de um procedimento básico de teste."</p>
              <p>&nbsp;</p>
              <p className="text-neutral-400 text-[10px] font-sans">📱 [WhatsApp — mensagem do "Nubank"]: "Protocolo de segurança #28471. Escaneie o QR Code abaixo para validação da conta:" [QR CODE]</p>
              <p>&nbsp;</p>
              <p><strong className="text-red-400">Golpista:</strong> "Recebeu? É só escanear e confirmar. Pode ir lá."</p>

              <div className="border border-red-500/40 bg-red-950/20 p-2.5 rounded-lg mt-2 font-sans">
                <span className="text-red-300 font-bold uppercase tracking-wider text-[10px]">Alerta Crítico:</span>
                <p className="text-slate-200 mt-1 text-[11px]">Dona Helena escaneia o QR Code. Na tela aparece "R$ 3.200,00 — Confirmar pagamento". Ela confirma achando que é teste de segurança.</p>
                <button 
                  onClick={() => onTapHelp('c31_test_payment')}
                  className="mt-2 text-[9px] bg-red-650 hover:bg-red-500 text-white font-extrabold py-1 px-2 rounded w-full block text-center uppercase tracking-wider cursor-pointer transition-colors"
                >
                  ⚠️ Entender o erro fatal
                </button>
              </div>
            </div>

            {/* Tap help pop */}
            {tapHelpId === 'c31_test_payment' && (
              <div className="absolute inset-x-4 bottom-5 bg-slate-950/95 border-2 border-red-500 p-4 rounded-xl z-20 shadow-2xl animate-in zoom-in-95 font-sans">
                <h5 className="font-bold text-red-400 text-xs uppercase flex items-center gap-1 justify-start">
                  <AlertOctagon className="w-4 h-4" /> TESTE DE PIX NÃO EXISTE
                </h5>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-normal text-left">
                  Este é o fulcro da armadilha: <strong className="text-white">Não existe transação teste no Pix</strong>. Se a tela do banco solicita a sua senha de transação ou exibe "Confirmar Pagamento", o dinheiro será debitado na mesma hora da sua conta para o golpista. Bancos possuem painéis integrados e nunca exigem que correntistas façam transferências para resolver perdas.
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[9px] bg-slate-800 text-white hover:bg-slate-700 px-2.5 py-1.5 rounded-md w-full font-bold cursor-pointer transition-all"
                >
                  Ok, gravei essa regra!
                </button>
              </div>
            )}
          </div>

          {/* O que aconteceu na verdade */}
          <div className="p-5 bg-red-500/10 border border-red-200 rounded-2xl flex flex-col gap-2 text-left">
            <h4 className="font-display font-medium text-sm text-red-800 flex items-center gap-1.5 uppercase font-bold justify-start">
              <AlertTriangle className="w-5 h-5 text-red-600 animate-bounce-slow" />
              ⚠️ O que aconteceu na verdade:
            </h4>
            <p className="text-xs text-on-surface-variant font-sans leading-relaxed">
              O QR Code era uma transferência Pix real de <strong>R$ 3.200,00</strong>. Dona Helena confirmou a transferência achando que era um "teste de segurança". O dinheiro foi direto para a conta do golpista. O nome "Nubank" no identificador de chamadas foi falsificado por uma técnica chamada <strong>spoofing</strong> — golpistas conseguem colocar qualquer nome ou número para aparecer na sua tela.
            </p>
          </div>

          {/* Sinais de alerta bento cards */}
          <div className="flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-on-surface">🔴 SINAIS DE ALERTA DO CONTATO:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 1:</strong> Bancos NUNCA pedem para escanear QR Codes enviando mensagens por WhatsApp ou telefone.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 2:</strong> Bancos NUNCA pedem "transferência teste", "Pix de verificação" ou trânsito de valores.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 3:</strong> Na tela apareceu "Confirmar pagamento" — não existe "teste" de mentira no Pix.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 4:</strong> A ligação cria pânico e urgência extrema ("compra de R$ 3.200") para impedir o raciocínio claro.</p>
              </div>
            </div>
          </div>

          {/* O que deveria ter feito */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 uppercase justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O que Dona Helena deveria ter feito:
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed font-sans">
              <p>📵 <strong className="text-on-surface">1. Desligar a ligação imediatamente:</strong> Diante de ligações urgentes de supostos assistentes de segurança de bancos, derrube a comunicação na mesma hora.</p>
              <p>📞 <strong className="text-on-surface">2. Ligar para canais fidedignos:</strong> Vire o seu cartão de plástico original e disque o número do SAC, Ouvidoria ou central oficial que está no verso do cartão ou no app próprio.</p>
              <p>🏢 <strong className="text-on-surface">3. Apoio físico:</strong> Se tiver dúvida conceitual, vá pessoalmente à sua agência bancária.</p>
              <p>🧠 <strong className="text-on-surface">4. Lembrar sempre:</strong> Banco NUNCA liga pedindo senhas, Pix, leitura de QR Code ou instalação externa de algum aplicativo.</p>
            </div>
          </div>
        </div>
      )}

      {/* Versão 2: Roberto */}
      {activeSub === 'c32_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 font-sans">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Contexto de Análise</p>
              <p className="mt-1 leading-normal">Roberto recebe uma mensagem de WhatsApp exibindo o selo oficial e foto do Bradesco. Mas o remetente na verdade é uma conta business fraudulenta.</p>
            </div>
          </div>

          {/* WhatsApp GUI Simulation */}
          <div className="bg-emerald-300/10 border-2 border-emerald-500/20 rounded-3xl overflow-hidden shadow-lg max-w-sm mx-auto w-full flex flex-col min-h-[340px] font-sans">
            {/* Header top bar */}
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[#075E54]">B</div>
                <div>
                  <h4 className="font-bold text-xs uppercase">Bradesco Segurança 🔒</h4>
                  <span className="text-[9px] text-emerald-250">Comercial • Online</span>
                </div>
              </div>
            </div>

            {/* Conversation list */}
            <div className="flex-1 bg-[#ECE5DD] p-4 flex flex-col gap-3.5 min-h-[220px] justify-end">
              <div className="bg-white p-3 rounded-xl max-w-[85%] self-start text-xs text-left shadow-2xs relative rounded-tl-none">
                <strong className="text-[#075E54] block mb-1">Bradesco:</strong>
                <p className="leading-relaxed font-sans text-neutral-800">
                  🔒 <strong>ALERTA DE SEGURANÇA BRADESCO</strong><br/>
                  Prezado Roberto,<br/>
                  Identificamos um acesso não autorizado à sua conta. Para sua proteção, precisamos confirmar seus dados:<br/>
                  1️⃣ Número da agência<br/>
                  2️⃣ Número da conta<br/>
                  3️⃣ <strong>Senha de 4 dígitos do cartão</strong><br/>
                  Responda esta mensagem com as informações para evitar o bloqueio da conta em 2 horas.
                </p>
              </div>

              <div className="bg-[#DCF8C6] p-3 rounded-xl max-w-[85%] self-end text-xs text-left shadow-2xs relative rounded-tr-none">
                <p className="font-sans text-neutral-850">Roberto: Agência 1234, conta 567890, senha 5...</p>
              </div>
            </div>
          </div>

          {/* Warning Stop bar */}
          <div className="p-4 bg-red-650 text-white rounded-2xl flex flex-col gap-1 shadow-md text-left">
            <h5 className="font-display font-black text-sm uppercase flex items-center gap-1.5 justify-start">
              <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
              🛑 PARE! ROBERTO ESTÁ CAINDO NO GOLPE!
            </h5>
            <p className="text-xs text-red-100 font-sans leading-relaxed">
              Bancos comerciais lícitos <strong className="text-white bg-red-950 px-1 py-0.5 rounded text-xs">NUNCA, sob hipótese alguma</strong>, solicitam sua senha secreta de acesso ao aplicativo, token de SMS ou senha do cartão físico via WhatsApp!
            </p>
          </div>

          {/* Regras de ouro */}
          <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 uppercase flex items-center gap-1.5 justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ REGRA ABSOLUTA DA MÁXIMA SEGURANÇA:
            </h4>
            <p className="text-xs font-semibold text-emerald-950 font-sans">
              Nunca forneça ou digite por mensagem ou ligação:
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-on-surface-variant font-sans">
              <div className="p-2.5 bg-white border rounded-lg">🔑 Senha do Cartão</div>
              <div className="p-2.5 bg-white border rounded-lg">📱 Senha do App</div>
              <div className="p-2.5 bg-white border rounded-lg">🔒 Número Completo do Cartão</div>
              <div className="p-2.5 bg-white border rounded-lg">🔒 Código de Segurança (CVV)</div>
              <div className="p-2.5 bg-white border rounded-lg col-span-2 text-center text-red-650 font-black bg-white-55 border-red-150">
                Se alguém te pediu qualquer uma dessas informações, é GOLPE. Sempre.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 4: GOLPE DO PIX ERRADO E REGULAMENTO MED
   ============================================================================ */
interface ChapterFourPixProps {
  activeSub: 'c41_pix' | 'c42_pix';
  onChangeSub: (sub: 'c41_pix' | 'c42_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterFourPix: React.FC<ChapterFourPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          O que é o Golpe do Pix Errado?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Esse é um golpe engenhoso. O golpista envia uma transferência para a vítima e solicita que ela decida fazer uma nova transferência via Pix para devolver o valor à conta de origem. Em seguida, o criminoso aciona a ferramenta de defesa do Banco Central chamada <strong className="text-on-surface">MED (Mecanismo Especial de Devolução)</strong> alegando fraude. Na prática, a vítima acaba devolvendo o dinheiro ao golpista e ainda tem seus próprios recursos bloqueados pelo banco durante a apuração de fraudes, sofrendo um prejuízo duplo.
        </p>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o segmento de estudo:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c41_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c41_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 1: Fernanda e a Devolução
          </button>
          <button
            onClick={() => { onChangeSub('c42_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c42_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Versão 2: Mecanismo de Estorno Seguro (MED)
          </button>
        </div>
      </div>

      {/* Versão 1: Fernanda e a conversação */}
      {activeSub === 'c41_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 font-sans">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Histórico Real do Incidente</p>
              <p className="mt-1 leading-normal">Fernanda verifica o extrato e vê que recebeu um Pix de R$ 600 de alguém que não conhece. Pouco depois, recebe uma mensagem no WhatsApp:</p>
            </div>
          </div>

          {/* Client Device WhatsApp mockup */}
          <div className="bg-emerald-300/10 border-2 border-emerald-500/20 rounded-3xl overflow-hidden shadow-lg max-w-sm mx-auto w-full flex flex-col min-h-[350px] font-sans">
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[#075E54]">?</div>
                <div>
                  <h4 className="font-bold text-xs">Afastado Desconhecido</h4>
                  <span className="text-[8px] text-emerald-250">Online</span>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-[#ECE5DD] p-4 flex flex-col gap-3 min-h-[220px] justify-end text-left">
              <div className="bg-white p-3 rounded-xl max-w-[85%] self-start text-xs shadow-2xs relative rounded-tl-none">
                <p className="font-sans leading-relaxed text-neutral-800">
                  "Oi! Tudo bem? Desculpa te incomodar. Eu fiz um Pix errado agora pra sua chave. Eram R$ 600 que eram pro meu fornecedor, mas digitei a chave errada. Você pode ver aí se caiu na sua conta?"
                </p>
                <div className="text-right text-[9px] text-neutral-450 mt-1">11:47</div>
              </div>

              <div className="bg-[#DCF8C6] p-3 rounded-xl max-w-[85%] self-end text-xs shadow-2xs relative rounded-tr-none">
                <p className="font-sans text-neutral-850">"Deixe-me conferir... Sim, realmente caiu R$ 600 de um depositante anônimo."</p>
                <div className="text-right text-[9px] text-neutral-500 mt-1">11:48</div>
              </div>

              <div className="bg-white p-3 rounded-xl max-w-[85%] self-start text-xs shadow-2xs relative rounded-tl-none font-sans">
                <p className="text-neutral-800 leading-relaxed">
                  "Ai que alívio! 🙏 Por favor, pode me devolver? A chave certa é essa:<br/>
                  <strong>CPF: 987.654.321-00</strong><br/>
                  Nome: Marcos Oliveira<br/>
                  Por favor, é urgente! Se eu não pagar meu fornecedor hoje ele cancela minha mercadoria 😰"
                </p>
                
                <button 
                  onClick={() => onTapHelp('c41_wrong_key')}
                  className="mt-2 text-[9.5px] bg-red-650 hover:bg-red-500 text-white font-extrabold py-1 px-2 rounded w-full block text-center uppercase tracking-wide cursor-pointer transition-colors"
                >
                  ⚠️ Alerta de Chave Diferente
                </button>
              </div>
            </div>

            {/* Tap helper */}
            {tapHelpId === 'c41_wrong_key' && (
              <div className="p-4 bg-slate-950 text-white border-t-2 border-red-500 animate-in slide-in-from-bottom font-sans">
                <h5 className="font-bold text-red-400 text-xs uppercase flex items-center gap-1 justify-start">
                  <AlertOctagon className="w-4 h-4 text-red-500" /> CHOQUE DE CHAVE E MECANISMO DE FRAUDE
                </h5>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-normal text-left">
                  <strong>Pare! Fernanda está caindo em um golpe!</strong> O golpista mandou os R$ 600 de propósito (possivelmente usando o saldo subtraído de outra vítima inocente). Se Fernanda devolver para a chave indicada por ele (conta de Marcos Oliveira), Fernanda transfere novos R$ 600 seus. Em seguida, a quadrilha ativa o MED alegando que houve transferência indevida e o banco subtrai outros R$ 600 da Fernanda. Resultado: Fernanda perde R$ 600 devolvidos + R$ 600 congelados sistemicamente.
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[9px] bg-slate-800 text-white py-1.5 rounded w-full block text-center font-bold cursor-pointer hover:bg-slate-700"
                >
                  Entendi essa fraude!
                </button>
              </div>
            )}
          </div>

          {/* Sinais de alerta */}
          <div className="flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-on-surface">🔴 SINAIS DE ALERTA ESPECÍFICOS:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans text-neutral-800">
              <div className="bg-white border rounded-xl p-4 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <p className="font-bold text-neutral-900">❌ Sinal 1: Pix inesperado</p>
                <p className="text-on-surface-variant text-[11px] mt-1">Pix inesperado de desconhecido — ninguém manda R$ 600 de verdade "por engano" no dia-a-dia.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <p className="font-bold text-neutral-900">❌ Sinal 2: Chave diferente</p>
                <p className="text-on-surface-variant text-[11px] mt-1">O golpista pede para devolver para uma chave diferente daquela que efetuou o envio original.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <p className="font-bold text-neutral-900">❌ Sinal 3: Chantagem de tempo</p>
                <p className="text-on-surface-variant text-[11px] mt-1">Expressar urgência acentuada e pressão psicológica exagerada para apressar as ações.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Versão 2: MED e o passo-a-passo seguro */}
      {activeSub === 'c42_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-5 bg-emerald-500/10 border border-emerald-300 rounded-2xl flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 flex items-center gap-1.5 uppercase justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              🛡 Mecanismo Especial de Devolução (MED):
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
              O Banco Central do Brasil criou o <strong>MED</strong> especificamente para amparar casos de enganos lícitos e fraudes financeiras digitais relatadas em até 80 dias. Quando uma conta alega golpe, o banco correspondente de destino faz uma varredura cautelar, retém e sequestra os montantes em favor da vítima caso comprovados indícios maliciosos.
            </p>
          </div>

          <div className="border border-outline-variant rounded-2xl p-4 bg-white text-left font-sans shadow-3xs">
            <h4 className="font-display font-medium text-sm text-on-surface mb-3 uppercase tracking-wider font-bold">📲 PROCEDIMENTO SEGURO DE RETORNO DO VALOR</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
              Em caso de Pix recebido por engano, o único procedimento seguro é utilizar a função "devolver" dentro do próprio aplicativo, para a conta de origem de envio.
            </p>
            <div className="flex flex-col gap-3 text-xs leading-relaxed text-on-surface-variant">
              <div className="bg-surface-container-low p-3 rounded-lg border">
                <p className="font-bold text-on-surface">1. Abra o app do seu banco comercial:</p>
                <p className="text-[11px] mt-0.5 text-neutral-500">Nunca realize uma operação avulsa digitando chaves indicadas por mensagens de texto.</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg border">
                <p className="font-bold text-on-surface">2. Localize a transação indesejada:</p>
                <p className="text-[11px] mt-0.5 text-neutral-500">Acesse o seu Extrato Bancário e encontre o Pix recebido de R$ 600.</p>
              </div>
              <div className="bg-emerald-100/30 p-3 rounded-lg border border-emerald-300">
                <p className="font-bold text-emerald-800">3. Toque na transação e selecione "Devolver":</p>
                <p className="text-[11px] mt-0.5 text-emerald-950">O dinheiro volta exatamente para a conta que o enviou de forma automática. NUNCA faça um novo Pix para uma chave de CPF ou telefone diferente dadas pelo remetente de forma verbal ou escrita.</p>
              </div>
              <div className="p-3 bg-neutral-50 text-neutral-500 rounded-lg text-center font-bold text-[11px] border">
                "Qualquer pedido diferente disso deve ser tratado conceitualmente como SUSPEITO de fraude."
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 5: SEQUESTRO VIRTUAL E DEEPFAKE DE VOZ CLONADA
   ============================================================================ */
interface ChapterFivePixProps {
  activeSub: 'c51_pix' | 'c52_pix';
  onChangeSub: (sub: 'c51_pix' | 'c52_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterFivePix: React.FC<ChapterFivePixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <PhoneCall className="w-5 h-5 text-primary" />
          O que é o Sequestro Virtual?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          O sequestro virtual é quando o golpista liga para a vítima (geralmente uma mãe, pai ou avô) fingindo que sequestrou alguém da família. As histórias mais usadas para extorquir dinheiro são: <strong>sequestro relâmpago</strong> ("me sequestraram, paga R$ 5.000 agora"), <strong>acidente de carro</strong> ("estou no hospital, preciso pagar para ser atendido") ou <strong>problema com a polícia</strong> ("fui preso, preciso de fiança"). Todas exploram o pânico e o choque emocional para impedir qualquer tentativa de checagem ou verificação independente.
        </p>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o cenário de Sequestro / Extorsão:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c51_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c51_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Cenário 1: Sequestro Clássico
          </button>
          <button
            onClick={() => { onChangeSub('c52_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c52_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Ameaça 2026: Clonagem por IA
          </button>
        </div>
      </div>

      {/* Cenário 1: Sequestro Clássico (Dona Marta) */}
      {activeSub === 'c51_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 font-sans">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Contexto do Caso Clínico</p>
              <p className="mt-1 leading-normal">Dona Marta, de 68 anos, recebe uma ligação assustadora às 22h de um número totalmente desconhecido. O ambiente de fundo reproduz gritos simulados.</p>
            </div>
          </div>

          {/* Call screen mockup */}
          <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-800 shadow-xl max-w-sm mx-auto w-full flex flex-col justify-between min-h-[350px] relative overflow-hidden font-sans">
            <div className="text-center pt-2">
              <span className="text-[10px] text-red-400 font-bold tracking-widest uppercase bg-red-500/20 px-2.5 py-1 rounded-full border border-red-500/20">🚨 LIGAÇÃO SUSPEITA</span>
              <h4 className="font-display font-black text-2xl mt-4 text-white">Número Desconhecido</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">Chamada Privada • Pressão Psicológica 🔊</p>
            </div>

            {/* Transcript simulation */}
            <div className="my-5 bg-slate-900/90 p-4 rounded-xl text-xs space-y-3 border border-slate-800 text-left leading-relaxed">
              <p className="text-neutral-500 text-[10px] italic">[Barulho caótico de fundo. Uma pessoa chorando desesperadamente]</p>
              <p><strong className="text-amber-400">Voz chorando (abafada):</strong> "Mãe!! Me ajuda!! Socorro, por favor!!"</p>
              <p><strong className="text-emerald-400">Dona Marta (em desespero):</strong> "Quem é?! Filho?! É você, Lucas?!"</p>
              <p><strong className="text-red-400">Golpista (voz hostil e ameaçadora):</strong> "Escuta aqui, dona Helena. Tô com o seu filho. Se a senhora quiser ver ele vivo de novo, vai fazer exatamente o que eu mandar. Se tentar desligar esse celular ou falar com alguém, eu limpo a conta e apago ele. Entendeu?"</p>
              <p><strong className="text-emerald-400">Dona Marta:</strong> "(chorando) Pelo amor de Deus, não faça nada de mal com ele! O que vocês querem?"</p>
              <p><strong className="text-red-400">Golpista:</strong> "Quero R$ 5.000,00 lícitos no Pix agora. Vou te mandar o SMS com a chave. Se ligar para a polícia, acabou."</p>
              <div className="border border-red-500/40 bg-red-950/20 p-2.5 rounded-lg mt-2 font-sans">
                <span className="text-red-300 font-bold uppercase tracking-wider text-[10px]">Alerta Crítico de Captura de Informação:</span>
                <p className="text-slate-200 mt-1 text-[11px]">Note como o próprio golpista não sabia o nome do filho. Foi a Dona Marta quem entregou em pânico: "É você, Lucas?". A partir daí, o criminoso usou o nome.</p>
                <button 
                  onClick={() => onTapHelp('c51_clash_trap')}
                  className="mt-2 text-[9px] bg-red-700 hover:bg-red-500 text-white font-extrabold py-1 px-2 rounded w-full block text-center uppercase tracking-wider cursor-pointer"
                >
                  ⚠️ Como desarmar essa isca verbal
                </button>
              </div>
            </div>

            {/* Tap helper helper */}
            {tapHelpId === 'c51_clash_trap' && (
              <div className="absolute inset-x-4 bottom-5 bg-slate-950/95 border-2 border-red-500 p-4 rounded-xl z-20 shadow-2xl animate-in zoom-in-95 font-sans">
                <h5 className="font-bold text-red-500 text-xs uppercase flex items-center gap-1 justify-start">
                  🛡 ISCA VERBAL REVERSA
                </h5>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-normal text-left">
                  Como eles ligam para listas frias, os golpistas geram sons genéricos. Se você disser em pânico: <strong className="text-white">"Filho, é você?"</strong>, você alimenta o golpe. A técnica de segurança consiste em perguntar o nome do cachorro da família, ou usar um nome falso inventado na hora para ver se o golpista confirma (ex: "Roberto, é você?" quando o nome do familiar é Lucas).
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[9px] bg-slate-800 text-white hover:bg-slate-700 px-2.5 py-1.5 rounded-md w-full font-bold cursor-pointer"
                >
                  Entendido!
                </button>
              </div>
            )}
          </div>

          {/* O que aconteceu na verdade */}
          <div className="p-5 bg-red-500/10 border border-red-200 rounded-2xl flex flex-col gap-2 text-left font-sans text-xs">
            <h4 className="font-display font-bold text-sm text-red-800 flex items-center gap-1.5 uppercase justify-start">
              <AlertTriangle className="w-5 h-5 text-red-650" />
              ⚠️ O que aconteceu na verdade:
            </h4>
            <p className="text-on-surface-variant leading-relaxed">
              O filho da Dona Marta estava lanchando ou dormindo no quarto dele, totalmente seguro. Ninguém foi sequestrado. O pânico de tempo irracional e a proibição absoluta de encerrar o contato telefônico são as únicas ferramentas de força que dão eficácia ao golpe.
            </p>
          </div>

          {/* Sinais */}
          <div className="flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-on-surface">🔴 SINAIS DE ALERTA DO SEQUESTRO SIMULADO:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-neutral-800">
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 1:</strong> A voz do suposto sequestrado é mantida abafada ou ensurdecedora para mascarar a falta de similaridade real.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 2:</strong> Proposição expressa de nunca encerrar a chamada telefônica, de modo a inviabilizar uma ligação de checagem ao familiar.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 3:</strong> Demanda por Pix imediato para contas aleatórias de chaves que não correspondem juridicamente à pessoa sequestrada.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Sinal 4:</strong> Nível alarmante de violência verbal e pressões sob cenários falsos de "vida ou morte".</p>
              </div>
            </div>
          </div>

          {/* O que deveria ter feito */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 uppercase justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ Plano de Emergência Defensivo:
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed font-sans">
              <p>📴 <strong className="text-on-surface">1. Desconectar o telefone:</strong> Mesmo sob o pavor instalado, encerre a ligação. Cortar essa linha de pânico é o único modo de recuperar a sanidade mental.</p>
              <p>📱 <strong className="text-on-surface">2. Ligar para o familiar real:</strong> Disque o número direto do seu familiar em outra linha de WhatsApp ou chamada de voz normal imediatamente.</p>
              <p>🔑 <strong className="text-on-surface">3. Definir Palavras de Segurança:</strong> Crie com seus pais e filhos uma senha secreta ("Amortecedor", por exemplo). Se o familiar ligar em apuros e não falar essa palavra exata, é golpe.</p>
              <p>🐕 <strong className="text-on-surface">4. Fazer uma Pergunta de Filtro:</strong> Pergunte um detalhe pessoal íntimo: "Qual o nome do nosso professor?" ou "Quem é a sua tia mais velha?".</p>
              <p>🚔 <strong className="text-on-surface">5. Acione o 190:</strong> Relate a extorsão criminal para a polícia militar de seu estado.</p>
            </div>
          </div>
        </div>
      )}

      {/* Cenário 2: Clonagem de Voz por IA (Deepfake) */}
      {activeSub === 'c52_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200 text-left">
          <div className="p-5 bg-gradient-to-br from-[#000] to-[#1A1A2E] text-white rounded-3xl border border-red-500/30 flex flex-col gap-3 relative overflow-hidden">
            <div className="absolute right-2 top-2">
              <Sparkles className="w-12 h-12 text-blue-500/20 animate-pulse" />
            </div>
            
            <h4 className="font-display font-black text-base text-blue-400 flex items-center gap-1.5 uppercase justify-start">
              <Video className="w-5 h-5 text-blue-500" />
              CRIMES COM INTELIGÊNCIA ARTIFICIAL EM 2026:
            </h4>
            
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              O golpe com IA é atualmente um dos mais perigosos do Pix. Utilizando softwares avançados de <strong>Deepfake de Áudio</strong>, criminosos precisam de apenas <strong className="text-white">15 segundos de um áudio público</strong> de sua rede social (um story do Instagram ou vídeo do TikTok) para clonar de forma perfeita a sua voz. Eles ligam para o seu avô ou pais e dizem estar em uma emergência simulando perfeitamente a sua respiração, sotaque e calão habitual.
            </p>

            <div className="bg-slate-900 border border-slate-800/85 p-3.5 rounded-xl text-xs space-y-2.5 leading-relaxed">
              <p className="text-red-400 font-bold uppercase tracking-wider text-[10px]">⚡ O Ponto Cego da Vítima:</p>
              <p className="text-slate-200">
                Como a voz é 100% idêntica, a vítima não desconfia do engano e realiza o envio do Pix de forma totalmente voluntária, crendo de coração que está socorrendo o seu próprio filho em uma extrema situação de perigo em rodovias ou pronto-socorros.
              </p>
            </div>

            <div className="p-3 bg-red-950/40 border border-red-500/20 rounded-xl">
              <p className="text-[11px] text-red-200 font-sans leading-relaxed">
                🧠 <strong className="text-white uppercase text-[10px]">REGRA DE BRANQUEAMENTO:</strong> Toda ligação de parente desesperado pedindo dinheiro urgente sob cenários drásticos deve gerar um bloqueio reflexivo automático. Pare de imediato, desligue a chamada de voz e faça contato ativo cruzado pela linha convencional para certificar o fato.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 6: GOLPE DO CPF CANCELADO (RECEITA FEDERAL FAKE)
   ============================================================================ */
interface ChapterSixPixProps {
  activeSub: 'c61_pix' | 'c62_pix';
  onChangeSub: (sub: 'c61_pix' | 'c62_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterSixPix: React.FC<ChapterSixPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          O que é o Golpe do CPF Cancelado?
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Uma nova onda de ataques no WhatsApp está tirando o sono dos brasileiros. O famoso "golpe do CPF cancelado" evoluiu de forma destrutiva: os criminosos utilizam <strong>Inteligência Artificial (IA)</strong> para varrer dados vazados na internet, gerando notificações fiscais personalizadas extremamente convincentes. Sob forte tom coercitivo, eles ameaçam suspender o CPF da pessoa e congelar contas de forma mandatória se não houver um Pix corretivo de quitação imediata de débitos.
        </p>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione a seção de estudos:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c61_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c61_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Cenário 1: Notificação de Vazamento
          </button>
          <button
            onClick={() => { onChangeSub('c62_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c62_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            Sinais de Alerta & Prevenção
          </button>
        </div>
      </div>

      {/* Cenário 1: Notificação do CPF de Seu José */}
      {activeSub === 'c61_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 font-sans">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">Contexto de Inteligência</p>
              <p className="mt-1 leading-normal">Seu José, de 71 anos, recebe no WhatsApp uma notificação ameaçadora contendo a sua foto oficial e dados cadastrais perfeitos obtidos em vazamentos pretéritos de mercado.</p>
            </div>
          </div>

          {/* WhatsApp UI */}
          <div className="bg-emerald-300/10 border-2 border-emerald-500/20 rounded-3xl overflow-hidden shadow-lg max-w-sm mx-auto w-full flex flex-col min-h-[350px] font-sans">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[#075E54]">🇧🇷</div>
                <div>
                  <h4 className="font-bold text-xs uppercase">Secretaria Receita Federal 🔒</h4>
                  <span className="text-[9px] text-emerald-250">Conta Governamental Falsa</span>
                </div>
              </div>
            </div>

            {/* Conversation Area */}
            <div className="flex-1 bg-[#ECE5DD] p-4 flex flex-col gap-3 min-h-[225px] justify-end">
              <div className="bg-white p-3.5 rounded-xl max-w-[90%] self-start text-xs text-left shadow-2xs relative rounded-tl-none font-sans">
                <strong className="text-[#075E54] block mb-1">Receita Federal:</strong>
                <p className="leading-relaxed text-neutral-800">
                  🇧🇷 <strong>RECEITA FEDERAL DO BRASIL - NOTIFICAÇÃO URGENTE</strong><br/><br/>
                  Prezado(a) <strong>JOSE ROBERTO DA SILVA</strong><br/>
                  CPF: 123.456.789-00<br/><br/>
                  Informamos que seu CPF se encontra em status de <strong>RISCO DE SUSPENSÃO E CANCELAMENTO</strong> devido a pendências fiscais não sanadas sob o exercício 2024.<br/><br/>
                  ⚠️ <strong>Dívida Total ativa:</strong> R$ 847,32<br/>
                  🚫 <strong>Sanções imediatas:</strong> Bloqueio sistêmico das contas correntes, cancelamento de passaporte e perda de benefício social.<br/><br/>
                  💰 <strong>DESCONTO EXTRAORDINÁRIO VIA PIX (40% de desconto):</strong> R$ 508,39 líquido.<br/>
                  Válido unicamente na data de hoje.<br/><br/>
                  🔗 <strong>Link para consulta:</strong> receita-federal-regularizar-cpf.com/consulta
                </p>
                
                <button 
                  onClick={() => onTapHelp('c61_fake_receita_link')}
                  className="mt-3 text-[9px] bg-red-700 hover:bg-red-500 text-white font-extrabold py-1 px-2.5 rounded w-full block text-center uppercase tracking-wider cursor-pointer"
                >
                  ⚠️ Validar domínio e links fakes
                </button>
              </div>
            </div>

            {/* Tap helper helper */}
            {tapHelpId === 'c61_fake_receita_link' && (
              <div className="p-4 bg-slate-950 text-white border-t-2 border-red-500 animate-in slide-in-from-bottom font-sans">
                <h5 className="font-bold text-red-500 text-xs uppercase flex items-center gap-1 justify-start">
                  🚨 DOMÍNIOS GOVERNAMENTAIS TERMINAM EM .GOV.BR
                </h5>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-normal text-left">
                  Este é o fulcro tecnológico: Qualquer site público autêntico do Governo do Brasil termina de forma imutável com a terminação <strong className="text-white">.gov.br</strong>. Domínios particulares como "receita-federal-regularizar-cpf.com" são criados em segundos por golpistas estrangeiros em servidores anônimos para captar fundos de Pix de maneira fraudulenta.
                </p>
                <button 
                  onClick={() => onTapHelp(null)}
                  className="mt-3 text-[9px] bg-slate-800 text-white py-1.5 rounded w-full block text-center font-bold cursor-pointer hover:bg-slate-700"
                >
                  Entendi essa regra do link!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sinais de Alerta & Prevenção */}
      {activeSub === 'c62_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-on-surface">🔴 PRINCIPAIS SINAIS DE FRAUDE FISCAL:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-neutral-800">
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Canais Informais:</strong> Órgãos públicos, como a Receita Federal ou Procuradorias da União, nunca utilizam mensagens de WhatsApp ou SMS para realizar cobranças de débitos cadastrais.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Meios de Liquidação:</strong> Tributos federais são quitados por canais bancários integrados ou guias exclusivas (como DARF), nunca por chaves Pix de pessoas físicas estranhas.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Coação Extrema:</strong> O uso de intimidações expressas em tom de "bloqueio mandatório hoje" serve para induzir desespero e ofuscar o comportamento analítico.</p>
              </div>
              <div className="bg-white border rounded-xl p-4 flex gap-2 border-l-4 border-l-red-500 shadow-3xs leading-relaxed">
                <span className="text-red-500 font-bold flex-shrink-0">❌</span>
                <p><strong>Domínio do Link:</strong> Endereços eletrônicos particulares desprovidos do clássico sufixo final oficial <strong>".gov.br"</strong>.</p>
              </div>
            </div>
          </div>

          {/* O que fazer */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-2xl border border-emerald-300 flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 uppercase justify-start">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ O que o cidadão deve fazer:
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-on-surface-variant leading-relaxed font-sans">
              <p>🚫 <strong className="text-on-surface">1. Abstenha-se de interagir:</strong> Nunca clique em hiperlinks recebidos no WhatsApp sob hipótese alguma.</p>
              <p>🌐 <strong className="text-on-surface">2. Valide pelo Canal Federal:</strong> Acesse o portal oficial e-CAC ou o site da Receita Federal inserindo o link diretamente no navegador para certificar a sua real saúde cadastral.</p>
              <p>☎️ <strong className="text-on-surface">3. Ligue no Disque 146:</strong> Canal gratuito fidedigno de apoio ao correntista e contribuinte nacional.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 7: COMO VERIFICAR COMPROVANTES REAIS
   ============================================================================ */
interface ChapterSevenPixProps {
  activeSub: 'c71_pix' | 'c72_pix';
  onChangeSub: (sub: 'c71_pix' | 'c72_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterSevenPix: React.FC<ChapterSevenPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left text-on-surface">
      {/* O que é */}
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          Análise Documental: Comprovante REAL vs FALSO
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Criminosos utilizam geradores automatizados de prints falsos, robôs de canais de Telegram e editores gráficos rápidos para adulterar recibos de transações Pix. O perigo é extremo para comerciantes de e-commerce offline e marketplaces de produtos usados (como OLX e Facebook Marketplace). Estude este guia gráfico e conceitual para extinguir perdas financeiras.
        </p>
      </div>

      {/* Selector tabs */}
      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione a ferramenta de análise:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c71_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c71_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            📊 Guia de Comparação Gráfica
          </button>
          <button
            onClick={() => { onChangeSub('c72_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c72_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🤥 Dicionário de Desculpas Comuns
          </button>
        </div>
      </div>

      {/* Guia de Comparação Gráfica */}
      {activeSub === 'c71_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          
          {/* Double panel side-by-side comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* COMPROVANTE REAL PANEL */}
            <div className="border border-emerald-500/35 bg-emerald-50/20 p-5 rounded-2xl relative shadow-3xs">
              <div className="absolute top-3 right-3 bg-emerald-500/10 text-emerald-800 font-black text-[9px] px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">
                REAL ✅
              </div>
              
              <h4 className="font-display font-bold text-sm text-emerald-800 mb-3 uppercase flex items-center gap-1.5 justify-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Elementos de Emissão Real
              </h4>

              <div className="flex flex-col gap-3 text-xs text-on-surface-variant leading-relaxed">
                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-emerald-500 text-base font-bold">✓</span>
                    1. Status Líquido do Pagamento:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Exibe expressamente o selo imutável: "Transferência concluída" ou "Transação Efetuada". Não há indícios condicionados.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-emerald-500 text-base font-bold">✓</span>
                    2. ID / Código de Transação Único:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Disponibilização do código alfanumérico regulado de registro (Ex: E1234567820260512143200).</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-emerald-500 text-base font-bold">✓</span>
                    3. Temporabilidade e Autenticidade:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Data e horário exatos que coadunam estritamente com o horário de fechamento das tratativas de compra.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-emerald-500 text-base font-bold">✓</span>
                    4. Formato de Compartilhamento Nativo:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5 font-sans">
                    O comprovante real pode ser exportado e compartilhado diretamente pelo app do banco em formato PDF formal ou texto estruturado oficial. Prints vulgares de tela contêm brechas de adulteração por editores gráficos gratuitos.
                  </p>
                </div>
              </div>
            </div>

            {/* COMPROVANTE FALSO PANEL */}
            <div className="border border-red-500/35 bg-red-50/20 p-5 rounded-2xl relative shadow-3xs">
              <div className="absolute top-3 right-3 bg-red-500/10 text-red-800 font-black text-[9px] px-2 py-0.5 rounded border border-red-500/20 uppercase tracking-widest">
                FALSO ❌
              </div>
              
              <h4 className="font-display font-bold text-sm text-red-800 mb-3 uppercase flex items-center gap-1.5 justify-start">
                <XCircle className="w-5 h-5 text-red-650" />
                Anomalias e Detecção de Fraude
              </h4>

              <div className="flex flex-col gap-3 text-xs text-on-surface-variant leading-relaxed">
                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-red-500 text-base font-bold">✗</span>
                    1. Marcas Clínicas de Status:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Indica termos de reserva como "Agendado", "Pendente em análise" ou simplesmente omite de forma deliberada o status.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-red-500 text-base font-bold">✗</span>
                    2. Layout Visual Desalinhado:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Espaçamento totalmente irregular entre palavras, logotipos do banco borrados/pixelados, tonalidades de cor ligeiramente anormais ou fontes tipográficas diferentes das habituais.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-red-500 text-base font-bold">✗</span>
                    3. Conflito Crítico de Dados:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">CPF parcial que não bate, nome do depositante diferente daquele realizando a compra ou dados do banco remetente incompatíveis com as conversas anteriores.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-neutral-150">
                  <p className="font-semibold text-neutral-900 flex items-center gap-1.5 justify-start">
                    <span className="text-red-500 text-base font-bold">✗</span>
                    4. Formato de Print Suspeito:
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">Enviado sempre em prints JPG ou PNG, que representam imagens rasterizadas simples fáceis de sofrerem montagem rápida.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Golden Rule banner */}
          <div className="p-5 bg-gradient-to-br from-amber-500/10 to-red-500/10 border-2 border-amber-300 rounded-2xl text-left font-sans">
            <h4 className="font-display font-black text-sm text-amber-800 flex items-center gap-1.5 uppercase justify-start">
              <Shield className="w-5 h-5 text-amber-600" />
              🛡 A REGRA INFALÍVEL DA SEGURANÇA MÁXIMA:
            </h4>
            <p className="text-xs text-on-surface-variant font-medium mt-1 leading-normal">
              <strong>Abra o aplicativo de seu banco. Verifique seu extrato e saldo líquidos. Se o montante não está lançado ali, o pagamento não existe. Ponto final.</strong>
            </p>
            <p className="text-[11px] text-neutral-500 mt-2">
              ⚠️ Pix é processado em no máximo 10 segundos pelo Banco Central do Brasil, 24 horas por dia, 7 dias por semana, inclusive feriados nacionais. Se mandaram um recibo impressível e a verba não se apresenta em seu extrato líquido corrente, trata-se de falsificação material. Não existe "Pix lícito que demora".
            </p>
          </div>
        </div>
      )}

      {/* Dicionário de Desculpas Comuns */}
      {activeSub === 'c72_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <h4 className="font-display font-bold text-sm text-on-surface">🤥 DESCULPAS UTILIZADAS POR ESTELIONATÁRIOS:</h4>
          
          <div className="border border-outline-variant rounded-2xl overflow-hidden bg-white shadow-3xs font-sans text-xs">
            <div className="bg-surface-container text-on-surface-variant font-bold grid grid-cols-2 p-3 border-b border-outline-variant">
              <span>Mensagem do Golpista 🤥</span>
              <span>A Verdade dos Fatos 🧠</span>
            </div>

            <div className="divide-y divide-outline-variant">
              <div className="grid grid-cols-2 p-3 text-[11px] leading-relaxed">
                <span className="font-bold text-red-600 bg-red-100/30 px-1 py-0.5 rounded self-start">"O Pix está demorando por oscilação hoje"</span>
                <span className="text-neutral-600 pl-2">O Pix é instantâneo e processado na mesma hora. Cai obrigatoriamente em até 10 segundos.</span>
              </div>
              
              <div className="grid grid-cols-2 p-3 text-[11px] leading-relaxed">
                <span className="font-bold text-red-600 bg-red-100/30 px-1 py-0.5 rounded self-start">"Meu banco está instável com problemas"</span>
                <span className="text-neutral-600 pl-2">Se a instituição dele está de fato offline, a transação não foi transmitida. O produto não deve ser conferido.</span>
              </div>

              <div className="grid grid-cols-2 p-3 text-[11px] leading-relaxed">
                <span className="font-bold text-red-600 bg-red-100/30 px-1 py-0.5 rounded self-start">"Demora até 30 minutos por regras"</span>
                <span className="text-neutral-600 pl-2">Não existe compensação retardada no Pix. O processamento é imediato ou é cancelado por estouro de tempo.</span>
              </div>

              <div className="grid grid-cols-2 p-3 text-[11px] leading-relaxed">
                <span className="font-bold text-red-600 bg-red-100/30 px-1 py-0.5 rounded self-start">"O Banco Central está processando lento"</span>
                <span className="text-neutral-600 pl-2">O Banco Central provê infraestrutura robusta automatizada. Eles não provocam represas manuais de transferências.</span>
              </div>

              <div className="grid grid-cols-2 p-3 text-[11px] leading-relaxed">
                <span className="font-bold text-red-600 bg-red-100/30 px-1 py-0.5 rounded self-start">"Fiz Pix agendado, cai amanhã cedinho"</span>
                <span className="text-neutral-650 pl-2 font-bold">Incorreto extrema! O agendamento de Pix pode ser sumariamente cancelado em dois cliques no menu do banco antes da compensação. Agendamento não representa transferência garantida de ativos.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 8: COMO BLOQUEAR O BANCO RAPIDAMENTE
   ============================================================================ */
interface ChapterEightPixProps {
  activeSub: 'c81_pix' | 'c82_pix';
  onChangeSub: (sub: 'c81_pix' | 'c82_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterEightPix: React.FC<ChapterEightPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  const bancos = [
    { nome: 'Nubank', tel: '0800 608 6236', canal: 'Chat no app' },
    { nome: 'Banco do Brasil', tel: '4004-0001', canal: 'App BB > Segurança' },
    { nome: 'Itaú', tel: '4004-4828', canal: 'App Itaú > Ajuda' },
    { nome: 'Bradesco', tel: '4002-0022', canal: 'App Bradesco > Central' },
    { nome: 'Caixa Econômica', tel: '0800 726 0101', canal: 'App Caixa > Segurança' },
    { nome: 'Santander', tel: '4004-3535', canal: 'App > Reportar problema Pix' },
    { nome: 'Inter', tel: '3003-4070', canal: 'Chat no app' },
    { nome: 'C6 Bank', tel: '3003-6116', canal: 'Chat no app' },
    { nome: 'PicPay', tel: '0800 025 8000', canal: 'Chat no app' },
  ];

  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left text-on-surface">
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Os primeiros 30 minutos são decisivos!
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Se você foi vítima de golpe, cada minuto conta para bloquear o dinheiro. Sua instituição irá avisar a instituição do suposto golpista em até 30 minutos. O caso será avaliado e, se for entendido que faz parte do MED, o recebedor do seu Pix terá os recursos disponíveis bloqueados na conta.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o canal de defesa rápida:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c81_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c81_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            📱 Telefones de Emergência dos Bancos
          </button>
          <button
            onClick={() => { onChangeSub('c82_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c82_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🔴 Como Contestar pelo App (MED)
          </button>
        </div>
      </div>

      {activeSub === 'c81_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="overflow-hidden border border-outline-variant rounded-2xl bg-white shadow-3xs">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#FFFDF5] text-amber-900 border-b font-display font-bold">
                <tr>
                  <th className="p-3">Banco</th>
                  <th className="p-3">Telefone</th>
                  <th className="p-3">Canal digital</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-neutral-800">
                {bancos.map((b) => (
                  <tr key={b.nome} className="hover:bg-neutral-50/50">
                    <td className="p-3 font-semibold text-neutral-900">{b.nome}</td>
                    <td className="p-3 font-mono text-primary font-bold">{b.tel}</td>
                    <td className="p-3 text-neutral-500">{b.canal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-amber-500/10 border border-amber-300 rounded-2xl text-xs text-amber-900 font-sans leading-relaxed">
            ⚠️ <strong>IMPORTANTE:</strong> Confirme sempre os números de telefone diretamente no site oficial do seu banco ou no verso do seu cartão, pois os canais podem mudar.
          </div>
        </div>
      )}

      {activeSub === 'c82_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-5 bg-emerald-500/5 border border-emerald-300/50 rounded-2xl">
            <h4 className="font-display font-medium text-sm text-emerald-800 font-bold mb-2 font-sans">💡 O que é o MED?</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Desde outubro de 2025, os bancos são obrigados a oferecer um acesso facilitado e visível para o registro de golpes diretamente no extrato da transação, reduzindo o tempo entre a percepção da fraude e o acionamento do MED.
            </p>
          </div>

          <div className="border border-outline-variant rounded-2xl p-5 bg-white shadow-3xs">
            <h4 className="font-display font-bold text-sm text-neutral-900 mb-4 uppercase">📋 Passo a passo simplificado para contestar:</h4>
            <div className="space-y-4 text-xs font-sans text-neutral-800">
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0">1</span>
                <div>
                  <p className="font-bold text-neutral-900">Abra o app do banco</p>
                  <p className="text-[11px] text-neutral-500">Acesse com sua senha ou biometria regular.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0">2</span>
                <div>
                  <p className="font-bold text-neutral-900">Vá em Extrato e encontre o Pix fraudulento</p>
                  <p className="text-[11px] text-neutral-500">Selecione exatamente o lançamento que gerou a fraude.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0">3</span>
                <div>
                  <p className="font-bold text-neutral-900">Toque na transação e selecione "Reportar problema" ou "Contestar"</p>
                  <p className="text-[11px] text-neutral-500">Isso dá início mecânico imediato ao acionamento do MED.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0">4</span>
                <div>
                  <p className="font-bold text-neutral-900">Siga as instruções e descreva o golpe</p>
                  <p className="text-[11px] text-neutral-500">Explique de forma objetiva o ocorrido.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="w-6 h-6 bg-primary text-white flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0">5</span>
                <div>
                  <p className="font-bold text-neutral-900">Guarde prints das conversas como prova</p>
                  <p className="text-[11px] text-neutral-500">Elas serão fundamentais para a análise e o Boletim de Ocorrência.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-outline-variant rounded-2xl p-5 bg-[#FFFDF5] shadow-3xs">
            <h4 className="font-display font-bold text-sm text-amber-950 mb-3 uppercase">⏱️ Prazos importantes do MED:</h4>
            <div className="space-y-2 text-xs font-sans text-neutral-800">
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <span>Abertura de reclamação pelo correntista</span>
                <span className="font-bold text-primary">Até 80 dias após a transação</span>
              </div>
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <span>Comunicação entre os bancos</span>
                <span className="font-bold text-primary">Até 30 minutos</span>
              </div>
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <span>Análise interna do caso de fraude</span>
                <span className="font-bold text-primary">Até 7 dias</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>Devolução do dinheiro (se for comprovado)</span>
                <span className="font-bold text-emerald-700">Até 96 horas após a análise</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-slate-950 text-slate-300 rounded-2xl border border-blue-500/20 font-sans">
            <h4 className="font-display font-black text-xs text-blue-400 uppercase tracking-wider mb-2">⚡ O que mudou em 2026 (MED 2.0):</h4>
            <p className="text-xs leading-relaxed">
              O Mecanismo Especial de Devolução existe desde 2021, mas a versão original tinha uma limitação crítica: o rastreamento parava na primeira conta de destino. Se o golpista transferia o dinheiro para outra conta logo em seguida, o valor sumia do radar. O <strong>MED 2.0</strong> resolve exatamente esse problema, permitindo que os bancos sigam o rastro por <strong>até 5 camadas</strong> de transferências subsequentes, aumentando drasticamente a chance de reter fundos subtraídos.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 9: O QUE FAZER APÓS CAIR EM UM GOLPE
   ============================================================================ */
interface ChapterNinePixProps {
  activeSub: 'c91_pix' | 'c92_pix';
  onChangeSub: (sub: 'c91_pix' | 'c92_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterNinePix: React.FC<ChapterNinePixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left text-on-surface">
      <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
        <h3 className="font-display font-bold text-lg text-primary mb-2 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-primary" />
          Plano de Ação em 7 Passos
        </h3>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Seu dinheiro ou de alguém que você ama foi enviado para golpistas? Aja imediatamente de forma fria e estruturada. Siga esse plano rígido de resposta pós-incidente para recuperar os recursos e proteger seus direitos.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-1">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione o plano ou regulamentação:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant font-sans">
          <button
            onClick={() => { onChangeSub('c91_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c91_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🚨 Plano de Ação em 7 Passos
          </button>
          <button
            onClick={() => { onChangeSub('c92_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c92_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            ⚖️ Seus Direitos & Canais de Denúncia
          </button>
        </div>
      </div>

      {activeSub === 'c91_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="space-y-4">
            <h4 className="font-display font-black text-xs text-red-650 tracking-wider uppercase mb-1 flex items-center gap-1.5 font-sans">
              <Clock className="w-4 h-4" /> NOS PRIMEIROS 30 MINUTOS:
            </h4>
            
            <div className="bg-white border rounded-2xl p-4 shadow-3xs font-sans text-xs space-y-3">
              <div className="flex gap-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">1️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Conteste no app do banco</p>
                  <p className="text-[11px] text-neutral-500">Vá no extrato → selecione o Pix → clique em "Reportar problema" ou "Contestar".</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">2️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Ligue para o banco</p>
                  <p className="text-[11px] text-neutral-500">Use o número de telefone de emergência constante no verso do seu cartão ou no app oficial.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">3️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Peça expressamente o acionamento do MED</p>
                  <p className="text-[11px] text-neutral-500 font-sans">Diga claramente ao atendente humano: <strong className="text-black">"Fui vítima de golpe de Pix e quero acionar o Mecanismo Especial de Devolução (MED)"</strong>.</p>
                </div>
              </div>
            </div>

            <h4 className="font-display font-black text-xs text-neutral-600 tracking-wider uppercase mb-1 mt-4 font-sans">⏱️ NAS PRIMEIRAS 24 HORAS:</h4>
            
            <div className="bg-white border rounded-2xl p-4 shadow-3xs font-sans text-xs space-y-3">
              <div className="flex gap-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">4️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Registre o Boletim de Ocorrência (B.O.)</p>
                  <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
                    Registre na delegacia online da Polícia Civil do seu estado. Inclua de forma detalhada: print do comprovante falso, conversa completa com o golpista, dados da transação (chave Pix, horário, valor informado).
                  </p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">5️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Guarde todas as provas</p>
                  <p className="text-[11px] text-neutral-500">Guarde comprovantes, prints, conversas e protocolos de atendimento.</p>
                </div>
              </div>
            </div>

            <h4 className="font-display font-black text-xs text-neutral-600 tracking-wider uppercase mb-1 mt-4 font-sans">⏱️ NOS DIAS SEGUINTES:</h4>
            
            <div className="bg-white border rounded-2xl p-4 shadow-3xs font-sans text-xs space-y-3">
              <div className="flex gap-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">6️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Acompanhe o caso</p>
                  <p className="text-[11px] text-neutral-500">Cobre o banco regulamente. O prazo regulamentar de análise do MED é de até 7 dias.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t pt-3">
                <span className="font-display font-bold text-lg text-primary flex-shrink-0">7️⃣</span>
                <div>
                  <p className="font-bold text-neutral-900">Procure ajuda jurídica se necessário</p>
                  <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
                    O ordenamento jurídico brasileiro prevê a responsabilização das instituições quando há falha na prestação do serviço pelas diretrizes do Código de Defesa do Consumidor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSub === 'c92_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="p-5 bg-emerald-500/5 border border-emerald-300 rounded-2xl text-xs font-sans text-emerald-950 leading-relaxed">
            <h4 className="font-display font-bold text-sm text-emerald-800 mb-2 font-sans">⚖️ Seus Direitos como Consumidor</h4>
            <p>
              O <strong>CDC (Código de Defesa do Consumidor)</strong> e a jurisprudência do STJ estabelecem que bancos têm responsabilidade objetiva por falhas na prestação de serviços.
            </p>
            <p className="mt-2 text-neutral-650 font-sans">
              Se o banco demorou para bloquear a conta do golpista, não ativou o MED a tempo ou falhou em mecanismos de segurança essenciais, ele pode ser condenado a devolver o valor integral, além de indenização por danos morais.
            </p>
          </div>

          <div className="border border-outline-variant rounded-2xl overflow-hidden bg-white shadow-3xs text-xs font-sans">
            <h4 className="font-display font-bold p-4 bg-neutral-50 border-b text-neutral-900 uppercase">🚨 Onde Denunciar Oficialmente:</h4>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFFDF5] text-amber-900 border-b font-display font-bold">
                <tr>
                  <th className="p-3">Canal</th>
                  <th className="p-3">Para quê</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-neutral-800">
                <tr>
                  <td className="p-3 font-semibold text-neutral-900">Delegacia Online do seu estado</td>
                  <td className="p-3 text-neutral-500">Boletim de Ocorrência oficial para investigação de crimes financeiros.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-neutral-900">Banco Central — bcb.gov.br</td>
                  <td className="p-3 text-neutral-500">Reclamação oficial administrativa contra a atuação ou omissão do banco.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-neutral-900">Procon do seu estado</td>
                  <td className="p-3 text-neutral-500">Defesa administrativa e amparo direto aos direitos do consumidor prejudicado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-neutral-900">consumidor.gov.br</td>
                  <td className="p-3 text-neutral-500">Registro de reclamação regulamentar direta contra a instituição bancária.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-neutral-900">Polícia Civil — DCCIBER</td>
                  <td className="p-3 text-neutral-500">Unidade especializada em crimes cibernéticos e estelionatos na internet.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 10: GANCHO FINAL — AGORA OS GOLPISTAS USAM IA PARA IMITAR VOZES E ROSTOS
   ============================================================================ */
interface ChapterTenPixProps {
  activeSub: 'c101_pix' | 'c102_pix';
  onChangeSub: (sub: 'c101_pix' | 'c102_pix') => void;
  tapHelpId: string | null;
  onTapHelp: (id: string | null) => void;
}

export const ChapterTenPix: React.FC<ChapterTenPixProps> = ({
  activeSub,
  onChangeSub,
  tapHelpId,
  onTapHelp
}) => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left text-on-surface">
      <div className="p-6 bg-slate-950 text-white rounded-2xl border border-red-500/30">
        <h3 className="font-display font-black text-lg text-red-500 mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
          A Inteligência Artificial amplia os golpes em 2026!
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed font-sans">
          Os golpes devem se tornar ainda mais sofisticados em 2026. Em vez de mensagens genéricas ou com erros evidentes, as fraudes tendem a começar com informações reais sobre a vítima, como nome e cidade, além de narrativas personalizadas e coerentes. A inteligência artificial amplia o alcance e a eficácia das técnicas de engenharia social, tornando os ataques mais rápidos, precisos e difíceis de identificar.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-1 font-sans">
        <span className="text-xs font-bold font-display uppercase tracking-wider text-on-surface-variant">Selecione a seção de IA:</span>
        <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-1.5 rounded-2xl border border-outline-variant">
          <button
            onClick={() => { onChangeSub('c101_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c101_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🤖 O que a IA faz em 2026
          </button>
          <button
            onClick={() => { onChangeSub('c102_pix'); onTapHelp(null); }}
            className={`py-3 px-2 rounded-xl text-center text-xs sm:text-sm font-bold font-display transition-all cursor-pointer ${activeSub === 'c102_pix' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            🛡️ Como se Proteger de IA
          </button>
        </div>
      </div>

      {activeSub === 'c101_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="border border-outline-variant rounded-2xl overflow-hidden bg-white shadow-3xs font-sans text-xs">
            <h4 className="font-display font-bold p-4 bg-neutral-50 border-b text-neutral-900 uppercase font-sans">Ameaças Tecnológicas Ativas:</h4>
            <div className="divide-y divide-outline-variant">
              <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 leading-relaxed">
                <div className="font-bold text-red-650 flex items-center gap-1.5 self-start">
                  <PhoneCall className="w-4 h-4 text-red-500" /> Clonagem de voz
                </div>
                <div className="sm:col-span-2 text-neutral-800">
                  Deepfake clona voz e rosto a partir de amostras públicas. Em golpes Pix, simula ligação de familiar pedindo transferência urgente. 15 segundos de áudio público são suficientes para clonar voz com entonação e sotaque exatos.
                  <p className="mt-1 text-[11px] text-neutral-500 italic">Gatilhos principais: Sequestro virtual ficitício, golpe "oi mãe" com áudios clonados.</p>
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 leading-relaxed">
                <div className="font-bold text-red-650 flex items-center gap-1.5 self-start">
                  <Video className="w-4 h-4 text-red-500" /> Deepfake de vídeo
                </div>
                <div className="sm:col-span-2 text-neutral-800">
                  O uso de deepfakes tende a se intensificar. Já circulam conteúdos falsos com imagens e vídeos de autoridades públicas anunciando supostas taxações ou mudanças urgentes e promocionais no Pix.
                  <p className="mt-1 text-[11px] text-neutral-500 italic">Foco: Anúncios maliciosos patrocinados em mídias de rede social.</p>
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 leading-relaxed">
                <div className="font-bold text-red-650 flex items-center gap-1.5 self-start">
                  <FileText className="w-4 h-4 text-red-500" /> Comprovantes por IA
                </div>
                <div className="sm:col-span-2 text-neutral-800">
                  O golpista envia um print de tela que parece idêntico a um comprovante real. Em 2026, eles utilizam geradores de comprovantes via IA que replicam perfeitamente as fontes, logos e códigos de autenticação bancários.
                  <p className="mt-1 text-[11px] text-neutral-500 italic">Vítimas: Comerciantes independentes e negociantes do Facebook/OLX.</p>
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 leading-relaxed">
                <div className="font-bold text-red-650 flex items-center gap-1.5 self-start">
                  <Users className="w-4 h-4 text-red-500" /> Mensagens personalizadas
                </div>
                <div className="sm:col-span-2 text-neutral-800">
                  "Em 2026, o golpe não começa com erro de português. Ele começa com o nome da vítima, sua cidade e uma história coerente que faz absoluto sentido para ela."
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSub === 'c102_pix' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-200">
          <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-5 text-xs text-emerald-950 font-sans space-y-4">
            <h4 className="font-display font-medium text-sm text-emerald-800 font-bold flex items-center gap-2 font-sans">
              <Shield className="w-5 h-5 text-emerald-600" />
              ✅ Como se proteger dos golpes com IA:
            </h4>
            
            <div className="space-y-4">
              <div className="flex gap-2 leading-relaxed">
                <span className="text-emerald-700 flex-shrink-0">🔑</span>
                <div>
                  <p className="font-bold text-neutral-900">Crie uma palavra de segurança com sua família</p>
                  <p className="text-[11px] text-neutral-600">Combine um código secreto simples que só vocês saibam para confirmar emergências reais e desatar clones criminosos de voz.</p>
                </div>
              </div>

              <div className="flex gap-2 border-t pt-3 leading-relaxed">
                <span className="text-emerald-700 flex-shrink-0">❓</span>
                <div>
                  <p className="font-bold text-neutral-900">Faça perguntas pessoais para testar o interlocutor</p>
                  <p className="text-[11px] text-neutral-600">"Qual o nome do nosso cachorro?", "onde foi nosso último aniversário?". O clone de voz do criminoso ou robôs baseados em IA não conseguirão responder a essas informações locais instantaneamente.</p>
                </div>
              </div>

              <div className="flex gap-2 border-t pt-3 leading-relaxed">
                <span className="text-emerald-700 flex-shrink-0">🔒</span>
                <div>
                  <p className="font-bold text-neutral-900">Limite a exposição nas redes sociais</p>
                  <p className="text-[11px] text-neutral-600">Quanto menos áudios e vídeos públicos expostos contendo sua voz, menor será o material disponível para que golpistas criem clones perfeitos.</p>
                </div>
              </div>

              <div className="flex gap-2 border-t pt-3 leading-relaxed">
                <span className="text-emerald-700 flex-shrink-0">⏸️</span>
                <div>
                  <p className="font-bold text-neutral-900">Na dúvida, desligue e ligue de volta</p>
                  <p className="text-[11px] text-neutral-600 font-sans">Sempre encerre a chamada de voz estranha e refaça a ligação de forma ativa no número oficial consolidado de seu contato.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#FFFDF5] border border-amber-300 rounded-2xl text-xs font-sans text-amber-950 leading-relaxed text-center font-bold">
            🧠 Lembre-se: O maior desafio continua sendo comportamental. A pressão emocional, a urgência e a aparência de legitimidade seguem sendo os principais gatilhos explorados pela engenharia social.
          </div>
        </div>
      )}
    </div>
  );
};


/* ============================================================================
   CAPÍTULO 11: PÁGINA FINAL — RESUMO & CTA
   ============================================================================ */
export const ChapterElevenPix: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 leading-relaxed text-left text-on-surface font-sans">
      <div className="p-6 bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-red-500/10 rounded-3xl border border-amber-300/40 text-center font-sans">
        <h3 className="font-display font-black text-xl text-amber-900 mb-2 font-display">
          🛡️ Guia Pix Blindado Concluído!
        </h3>
        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans max-w-sm mx-auto">
          Você estudou com afinco todas as defesas contra golpes digitais. Repasse este conhecimento, faça os testes e defenda a si mesmo e a quem você mais estima.
        </p>
      </div>

      <div className="bg-white border rounded-3xl p-6 shadow-xs font-sans">
        <h4 className="font-display font-bold text-base text-neutral-900 mb-5 flex items-center gap-2 font-sans">
          <Shield className="w-5 h-5 text-primary" />
          As 7 Regras de Ouro contra Golpes do Pix:
        </h4>

        <div className="space-y-4 text-xs font-sans text-neutral-850">
          <div className="flex items-start gap-3">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">🏦</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Comprovantem não é pagamento. Confira o extrato.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Nunca assuma envios baseados tão somente em arquivos JPG/PNG ou comprovantes avulsos. O dinheiro precisa de fato constar liquefeito no saldo.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">👀</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Sempre verifique o nome do destinatário antes de confirmar um Pix.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Leia atentamente as informações na tela final de digitação da senha bancária (titular, CPF/CNPJ, banco).</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">📵</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Banco NUNCA liga pedindo senha, Pix ou QR Code.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Nenhuma central oficial realiza chamadas pedindo transferências preventivas de segurança ou estorno via Pix.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">↩️</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Recebeu Pix errado? Use o botão "Devolver" no app. Nunca faça novo Pix.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Não transfira novos montantes usando chaves fornecidas de forma escrita ou verbal pelo remetente suspeito.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">⏸️</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Urgência é a arma do golpista. Pare, respire, verifique.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Eles tentam amedrontar ou apressar decisões para obscurecer seu comportamento analítico e preventivo natural.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">🔑</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Crie uma palavra de segurança com sua família.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Um código simples e oral imune a qualquer Deepfake ou vazamento público para confirmar apuros reais de parentes.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t pt-4">
            <span className="text-emerald-700 flex-shrink-0 text-base font-bold">🚨</span>
            <div>
              <p className="font-bold text-neutral-900 leading-none">Caiu no golpe? Acione o MED nos primeiros 30 minutos.</p>
              <p className="text-[11px] text-neutral-500 mt-1">Relate de imediato no app do banco para sequestrar preventivamente os recursos da conta do estelionatário.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 bg-red-500/10 border border-red-300 rounded-2xl text-center">
        <h5 className="font-display font-medium text-xs text-red-800 font-bold uppercase tracking-widest mb-1.5">🔴 Regra de ouro da segurança:</h5>
        <p className="text-xs text-red-950 font-bold italic">
          "Se parece urgente demais, bom demais ou assustador demais — é golpe."
        </p>
      </div>

      <div className="p-4 bg-amber-500/5 border border-amber-300/40 rounded-2xl text-center text-xs font-semibold leading-relaxed text-neutral-800">
        📢 "Este material pode salvar alguém de perder muito dinheiro. Compartilhe com quem você ama."
      </div>
    </div>
  );
};
