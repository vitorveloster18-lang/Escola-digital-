import React from 'react';
import { AlertTriangle, Shield, Volume2, Video, Bot, Smartphone, Ear, PlayCircle } from 'lucide-react';

export const AIIntro: React.FC = () => (
  <div id="ai_intro" className="flex flex-col gap-6 leading-relaxed font-sans text-xs">
    <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-6 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-20">
        <Bot className="w-32 h-32" />
      </div>
      <h2 className="font-display font-black text-xl mb-2 flex items-center gap-2 uppercase relative z-10">
        🤖 GOLPES COM INTELIGÊNCIA ARTIFICIAL: <br/> DEEPFAKE, VOZ CLONADA E VÍDEOS FALSOS
      </h2>
      <p className="font-bold text-indigo-300 mb-4 tracking-wide relative z-10 text-sm">O BÔNUS QUE PODE SALVAR SUA FAMÍLIA</p>
      
      <h3 className="font-bold text-sm text-indigo-200 mb-2 relative z-10">📌 INTRODUÇÃO</h3>
      <p className="text-white/90 mb-4 relative z-10">
        Você confia nos seus próprios olhos e ouvidos? E se eu te dissesse que, em 2026, ver e ouvir já não é garantia de verdade?
      </p>
      <p className="text-white/90 mb-4 relative z-10">
        Estamos vivendo uma nova era dos golpes digitais. O avanço das ferramentas de inteligência artificial tem elevado o risco de golpes digitais. A tecnologia permite simular com alto grau de realismo vozes, imagens e vídeos, tornando fraudes mais sofisticadas e difíceis de detectar.
      </p>
      
      <div className="flex flex-col gap-3 relative z-10">
        <h4 className="font-bold text-indigo-200 text-sm">Os números são assustadores:</h4>
        <div className="flex items-start gap-2 bg-white/10 p-3 rounded-lg border border-white/20 backdrop-blur-sm">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>O golpe do Pix usando deepfake e IA cresceu <strong>148% em 2025</strong>.</p>
        </div>
        <div className="flex items-start gap-2 bg-white/10 p-3 rounded-lg border border-white/20 backdrop-blur-sm">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>Entre 2024 e 2025, o uso de deepfakes e identidade sintética cresceu <strong>126% no Brasil</strong>. O país concentra quase 39% de todos os deepfakes detectados na América Latina.</p>
        </div>
        <div className="flex items-start gap-2 bg-white/10 p-3 rounded-lg border border-white/20 backdrop-blur-sm">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>Estimativas indicam que o número de deepfakes online saiu de cerca de 500 mil em 2023 para aproximadamente <strong>8 milhões</strong> em circulação até o ano passado, num aumento de 900%.</p>
        </div>
        <div className="flex items-start gap-2 bg-white/10 p-3 rounded-lg border border-white/20 backdrop-blur-sm">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>Um estudo da McAfee apontou que <strong>1 em cada 4 adultos</strong> já sofreu algum tipo de golpe de clonagem de voz por IA ou conhece alguma vítima.</p>
        </div>
      </div>
      
      <p className="italic text-indigo-200 mt-4 text-[11px] border-l-2 border-indigo-500 pl-3 relative z-10">
        "Em 2020 e 2021, eram rudimentares, a gente até dava risada. Hoje, impressionam e estão diretamente ligados à evolução da IA generativa" - Carlos Rodrigo, Serpro.
      </p>
    </div>
    
    <p className="text-sm font-medium text-on-surface">Este guia vai abrir seus olhos para a nova geração de golpes — e te ensinar a se proteger, mesmo quando o golpe parece perfeitamente real.</p>
    
    <div className="p-4 bg-error-container/10 border border-error/20 rounded-xl text-error-on-container flex gap-3 items-center shadow-sm">
      <div className="bg-error/10 p-2 rounded-full hidden sm:block">
         <Shield className="w-6 h-6 text-error" />
      </div>
      <div>
        <p className="font-bold text-sm tracking-wide text-error">Regra de Ouro:</p>
        <p className="text-xs mt-1">Em 2026, não confie apenas nos seus olhos e ouvidos. Confie nos seus PROTOCOLOS de verificação.</p>
      </div>
    </div>
  </div>
);

export const ChapterOneAI: React.FC = () => (
  <div className="flex flex-col gap-6 text-xs mt-8">
    <div className="flex flex-col gap-2">
        <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 1 <br/> O QUE É DEEPFAKE?</h3>
        <div className="w-12 h-1 bg-purple-600 rounded-full"></div>
    </div>
    
    <div className="space-y-4 text-on-surface-variant leading-relaxed">
        <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl">
            <h4 className="font-bold text-sm text-purple-900 mb-2">Em linguagem simples:</h4>
            <p className="text-purple-800 text-[11px] mb-3">Deepfake é uma técnica que utiliza inteligência artificial para criar vídeos, imagens ou áudios falsos extremamente realistas, simulando a identidade de uma pessoa. Na prática, pode imitar rostos, vozes e expressões com alto grau de precisão.</p>
            <p className="text-[11px] text-purple-900 font-medium">A palavra "deepfake" vem da união de duas palavras em inglês:</p>
            <ul className="list-disc pl-5 mt-1 text-purple-800 text-[11px]">
                <li><strong>"Deep"</strong> = Deep Learning (aprendizado profundo — tipo de IA)</li>
                <li><strong>"Fake"</strong> = Falso</li>
            </ul>
        </div>
        
        <div className="flex mt-2 mb-4 bg-surface-container-low p-3 rounded-lg border border-outline-variant items-start gap-2">
            <Bot className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <p className="text-[11px]"><strong>Em linguagem simples:</strong> É quando um computador "aprende" como uma pessoa se parece e fala, e depois cria vídeos ou áudios falsos tão realistas que parecem verdadeiros.</p>
        </div>

        <div>
            <h4 className="font-bold text-sm text-on-surface mb-3">Como a IA cria um deepfake:</h4>
            <div className="space-y-3 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-purple-100 before:via-purple-400 before:to-purple-100">
                <div className="relative flex items-start md:justify-center">
                    <div className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 shadow-sm flex-shrink-0">1️⃣</div>
                    <div className="bg-white border border-outline-variant p-3 rounded-xl ml-4 md:ml-6 w-[calc(100%-3rem)] md:w-96 shadow-sm">
                        <span className="font-bold text-purple-700 block mb-1">Coleta</span>
                        <p className="text-[11px]">A IA coleta fotos, vídeos e áudios públicos da pessoa (redes sociais, YouTube, WhatsApp).</p>
                    </div>
                </div>
                <div className="relative flex items-start md:justify-center">
                     <div className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 shadow-sm flex-shrink-0">2️⃣</div>
                     <div className="bg-white border border-outline-variant p-3 rounded-xl ml-4 md:ml-6 w-[calc(100%-3rem)] md:w-96 shadow-sm">
                         <span className="font-bold text-purple-700 block mb-1">Aprendizado</span>
                         <p className="text-[11px]">A inteligência artificial vai reconhecer padrões, como movimentos, trações do rosto, voz e comportamentos. Aprende como a pessoa se comporta.</p>
                     </div>
                </div>
                <div className="relative flex items-start md:justify-center">
                     <div className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 shadow-sm flex-shrink-0">3️⃣</div>
                     <div className="bg-white border border-outline-variant p-3 rounded-xl ml-4 md:ml-6 w-[calc(100%-3rem)] md:w-96 shadow-sm">
                         <span className="font-bold text-purple-700 block mb-1">Geração</span>
                         <p className="text-[11px]">A IA gera um vídeo, imagem ou áudio novo — que nunca existiu — mas que parece incrivelmente real.</p>
                     </div>
                </div>
                <div className="relative flex items-start md:justify-center">
                     <div className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 shadow-sm flex-shrink-0">4️⃣</div>
                     <div className="bg-white border border-outline-variant p-3 rounded-xl ml-4 md:ml-6 w-[calc(100%-3rem)] md:w-96 shadow-sm">
                         <span className="font-bold text-error block mb-1">Golpe</span>
                         <p className="text-[11px]">O criminoso usa o conteúdo falso para enganar vítimas, como familiares ou empresas, para roubar dinheiro.</p>
                     </div>
                </div>
            </div>
        </div>

        <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-6">
            <h4 className="font-bold text-sm text-on-surface mb-3">Os 3 tipos de deepfake:</h4>
            <div className="grid grid-cols-1 gap-3">
                <div className="bg-white p-3 rounded-xl border border-outline-variant flex gap-3 items-center">
                    <Video className="w-8 h-8 text-indigo-500" />
                    <div>
                        <strong className="text-[12px] block text-on-surface">🎭 Deepfake de Vídeo</strong>
                        <p className="text-[10px] text-on-surface-variant">Troca o rosto de uma pessoa por outra em vídeos. <span className="text-error font-bold mt-1 block">Nível de perigo em 2026: ⚠️⚠️⚠️⚠️ Alto</span></p>
                    </div>
                </div>
                <div className="bg-error/10 p-3 rounded-xl border border-error/20 flex gap-3 items-center">
                    <Volume2 className="w-8 h-8 text-error" />
                    <div>
                        <strong className="text-[12px] block text-error-on-container">🎙️ Deepfake de Voz (Deepvoice)</strong>
                        <p className="text-[10px] text-error">Clona a voz de alguém para criar áudios falsos absurdamente reais. <span className="font-bold mt-1 block text-error">Nível de perigo em 2026: ⚠️⚠️⚠️⚠️⚠️ MUITO ALTO</span></p>
                    </div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-outline-variant flex gap-3 items-center">
                    <PlayCircle className="w-8 h-8 text-amber-500" />
                    <div>
                        <strong className="text-[12px] block text-on-surface">🖼️ Deepfake de Imagem</strong>
                        <p className="text-[10px] text-on-surface-variant">Cria fotos realistas de pessoas que não existem ou altera fotos originais. <span className="text-amber-600 font-bold mt-1 block">Nível de perigo: ⚠️⚠️⚠️ Médio-Alto</span></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </div>
);

export const ChapterTwoAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 2 <br/> O QUE É DEEPVOICE (CLONAGEM DE VOZ)?</h3>
          <p className="font-bold text-error uppercase tracking-wider text-[10px]">O golpe mais perigoso de 2026</p>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <p>Na prática, o deepfake de voz é mais perigoso porque a tecnologia está mais madura, é mais rápido de produzir e funciona perfeitamente por telefone.</p>
          
          <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
              <h4 className="font-bold text-sm text-on-surface mb-2">Como funciona a clonagem de voz:</h4>
              <p className="text-[11px] mb-2">A clonagem de voz é uma técnica que utiliza IA para replicar com precisão o timbre, entonação e ritmo da fala de uma pessoa. Com apenas alguns segundos de áudio — retirados de redes sociais, vídeos ou WhatsApp — softwares conseguem gerar vozes sintéticas quase idênticas às originais.</p>
              <p className="text-[11px]">As ferramentas de IA disponíveis em 2026 reproduzem sotaque com tão alto grua de realismo que a distinção entre a voz real e a falsa se torna quase impossível para quem recebe a ligação.</p>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl mt-4">
              <h4 className="font-bold text-sm text-indigo-900 mb-3 flex items-center gap-2"><Ear className="w-5 h-5"/> Quanto de áudio é necessário?</h4>
              <table className="w-full text-left text-[11px] border-collapse bg-white rounded-lg overflow-hidden border border-indigo-100">
                  <thead className="bg-indigo-100/50">
                      <tr>
                          <th className="p-2 border-b border-indigo-100 text-indigo-900">Ferramenta</th>
                          <th className="p-2 border-b border-indigo-100 text-indigo-900">Tempo de áudio</th>
                          <th className="p-2 border-b border-indigo-100 text-indigo-900">Resultado</th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr className="border-b border-indigo-50"><td className="p-2 font-bold text-indigo-800">OpenAI Voice Engine</td><td className="p-2 text-error font-medium">15 segundos</td><td className="p-2">Voz quase idêntica</td></tr>
                      <tr><td className="p-2 font-bold text-indigo-800">Outras ferramentas</td><td className="p-2">3 a 30 segundos</td><td className="p-2">Variável</td></tr>
                  </tbody>
              </table>
              <p className="text-[10px] mt-2 italic text-indigo-800">O Voice Engine da OpenAI precisa apenas de uma entrada de texto e uma única amostra de áudio de 15 segundos para gerar uma fala natural e semelhante à original.</p>
          </div>

          <div className="bg-white border border-outline-variant p-4 rounded-xl mt-4">
              <h4 className="font-bold text-sm text-on-surface mb-3">De onde os golpistas tiram sua voz?</h4>
              <p className="text-[11px] mb-3">As fontes mais exploradas são stories no Instagram, vídeos no TikTok, áudios em grupos e vídeos no YouTube. Perfis públicos fornecem todo o material.</p>
              <div className="space-y-2 text-[11px]">
                  <div className="flex items-center justify-between p-2 bg-error/10 rounded border border-error/20">
                      <span className="font-bold">📱 Stories do Instagram</span>
                      <span className="bg-error text-white px-2 py-0.5 rounded text-[10px] font-bold">🔴 MUITO ALTO (áudios curtos)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-error/10 rounded border border-error/20">
                      <span className="font-bold">🎵 Vídeos no TikTok</span>
                      <span className="bg-error text-white px-2 py-0.5 rounded text-[10px] font-bold">🔴 MUITO ALTO (muita exposição)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-error/5 rounded border border-error/10">
                      <span className="font-bold">💬 Áudios em grupos WhatsApp</span>
                      <span className="bg-error/80 text-white px-2 py-0.5 rounded text-[10px] font-bold">🔴 ALTO (encaminhados)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-amber-50 rounded border border-amber-200">
                      <span className="font-bold">🎥 Vídeos no YouTube</span>
                      <span className="bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-bold">🟡 ALTO (material longo)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-amber-50 rounded border border-amber-200">
                      <span className="font-bold">📞 Ligações desconhecidas</span>
                      <span className="bg-amber-400 text-white px-2 py-0.5 rounded text-[10px] font-bold">🟡 MÉDIO</span>
                  </div>
              </div>
          </div>

          <div className="bg-error/10 border border-error/30 p-5 rounded-2xl mt-4 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-3 opacity-10">
                 <AlertTriangle className="w-16 h-16 text-error" />
             </div>
             <h4 className="font-bold text-sm text-error mb-2 relative z-10 flex items-center gap-2">⚠️ O golpe da "ligação silenciosa" (roubo de voz)</h4>
             <p className="text-[11px] text-error-on-container mb-2 relative z-10">Secretarias de Segurança Pública emitiram alerta: criminosos ligam se passando por delegacias de polícia ou outras instituições para tratar de uma "ocorrência".</p>
             <p className="text-[11px] text-error-on-container mb-3 relative z-10">Durante a ligação, fazem perguntas simples, <strong>apenas para gravar sua voz dizendo "Sim", "Alô", "Quem fala?"</strong>. Com o material, usam IA para reconstruir falas e enviar áudios para seus familiares pedindo Pix.</p>
             <div className="bg-white/60 p-3 rounded-lg border border-error/20 relative z-10 text-center">
                 <p className="font-bold text-sm text-error italic">"Por menos de R$ 30 por mês, qualquer pessoa pode clonar uma voz. É mais barato que uma pizza."</p>
             </div>
          </div>

      </div>
    </div>
);

export const ChapterThreeAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 3 <br/> CLONAGEM DE VOZ EM GOLPES REAIS</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <h4 className="font-bold text-sm text-on-surface mb-2">Como o golpe acontece na prática:</h4>
         <p>O golpe começa com uma ligação ou mensagem carregada de urgência. Uma voz clonada idêntica à de um filho relata um acidente, assalto ou problema grave e exige Pix imediato. O golpista clona a partir de áudios públicos, sem precisar hackear o celular da vítima.</p>

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3">Os roteiros mais usados:</h4>
             <ul className="list-disc pl-5 mt-1 space-y-2 text-[11px]">
                 <li><strong>Sequestro relâmpago:</strong> "me sequestraram, paga R$ 5.000 agora"</li>
                 <li><strong>Acidente de carro:</strong> "estou no hospital, preciso pagar para ser atendido"</li>
                 <li><strong>Problema com a polícia:</strong> "fui preso, preciso de fiança"</li>
             </ul>
             <p className="text-[11px] mt-3 font-bold text-error">Todas as histórias exploram o pânico para impedir a vítima de verificar.</p>
         </div>

         <div className="bg-white border-2 border-indigo-100 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-indigo-900 mb-4 flex items-center gap-2">🔹 CONVERSA SIMULADA 3.1: Voz clonada pedindo dinheiro</h4>
             
             <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                 <div className="flex justify-center mb-2"><span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-1 rounded-full font-bold">📞 LIGAÇÃO DE VOZ</span></div>
                 
                 <p className="text-[11px]"><strong>"Lucas" (voz clonada por IA):</strong> Mãe? <em>(tom aflito, com sotaque e jeito idênticos)</em></p>
                 <p className="text-[11px]"><strong>Dona Rosa:</strong> Lucas! Filho! Tudo bem?</p>
                 <p className="text-[11px]"><strong>"Lucas" (voz clonada):</strong> Mãe, aconteceu uma coisa... <em>(pausa)</em> Eu tava saindo do trabalho e bati o carro. Tô aqui no hospital. O outro motorista ficou ferido e a polícia tá aqui. Dizem que preciso pagar fiança senão vou preso...</p>
                 <p className="text-[11px]"><strong>Dona Rosa:</strong> Meu Deus, filho! Você tá machucado?!</p>
                 <p className="text-[11px]"><strong>"Lucas" (voz clonada):</strong> Eu tô bem, mãe. Mas preciso de R$ 4.800 agora pra fiança. Meu app do banco tá travado. Faz um Pix pra conta do advogado. Mãe, por favor, não desliga e não liga pra ninguém, a polícia não deixa usar o celular!</p>
             </div>
             
             <div className="bg-error/10 border border-error/20 p-4 rounded-xl mt-4">
                 <strong className="text-error text-[11px] block mb-2">⚠️ O QUE ACONTECEU:</strong>
                 <p className="text-[11px] text-error-on-container">O Lucas estava em casa. A voz foi clonada de um vídeo do Instagram. Combinado com pânico, a mãe não teve chance de duvidar.</p>
                 
                 <strong className="text-error text-[11px] block mt-4 mb-2">🔴 SINAIS DE ALERTA:</strong>
                 <ul className="text-[11px] space-y-1 text-error-on-container">
                     <li>❌ Ligação de número desconhecido</li>
                     <li>❌ Pix para conta de terceiro ("advogado")</li>
                     <li>❌ "Não desliga" - tentativa de impedir verificação</li>
                     <li>❌ Cenário de vida ou morte</li>
                     <li>❌ Hospitais/polícia não cobram "fiança por Pix"</li>
                 </ul>
             </div>
             
             <div className="bg-green-50 border border-green-200 p-4 rounded-xl mt-4 text-[11px] text-green-900">
                 <strong className="block mb-2">✅ O QUE FAZER:</strong>
                 <ul className="space-y-1">
                     <li>📵 DESLIGAR O TELEFONE — mesmo com medo</li>
                     <li>📞 Ligar imediatamente para o número VERDADEIRO</li>
                     <li>🔑 Usar a <strong>palavra de segurança</strong> da família</li>
                     <li>❓ Fazer pergunta pessoal que a IA não saberia (ex: "Qual nome do seu 1º bicho de estimação?")</li>
                 </ul>
             </div>
         </div>

         <div className="bg-white border-2 border-green-100 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-green-900 mb-4 flex items-center gap-2">🔹 CONVERSA SIMULADA 3.2: Áudio falso no WhatsApp</h4>
             
             <div className="space-y-3 bg-[#EFEFEF] p-4 rounded-xl border border-gray-300 relative">
                 <div className="absolute top-2 left-2 bg-green-500 text-white text-[9px] px-2 py-0.5 rounded-full font-bold">WhatsApp</div>
                 <p className="text-[10px] text-center text-gray-500 mt-4 mb-2">Ontem</p>
                 
                 <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[85%] border border-gray-100">
                     <p className="text-[11px] font-bold text-gray-800 mb-1">~ Número Desconhecido</p>
                     <div className="flex items-center gap-2 bg-[#F2F2F2] p-2 rounded-full mb-2">
                         <PlayCircle className="w-5 h-5 text-gray-500" />
                         <div className="flex-1 h-1 bg-green-400 rounded-full"></div>
                         <span className="text-[9px] text-gray-500">1:12</span>
                     </div>
                     <p className="text-[11px] text-gray-600 italic">"Carlos, é o Pedro. Cara, tô com um problema sério. Tive que trocar de número às pressas porque meu celular foi roubado. Preciso muito de uma ajuda. Preciso de R$ 2.500 pra pagar uma conta que vence hoje. Amanhã cedo eu te devolvo, prometo. Faz um Pix..."</p>
                 </div>
             </div>
             
             <div className="bg-surface-container-low p-4 rounded-xl mt-4 text-[11px] border border-outline-variant">
                 <strong className="block mb-1">⚠️ A Verdade:</strong>
                 <p className="mb-3">O celular não foi roubado. Áudio foi clonado de grupos de família da vítima em poucos minutos.</p>
                 
                 <strong className="text-error block mb-1">🔴 Sinais:</strong>
                 <p className="mb-3">Número desconhecido pedindo Pix para chave de terceiro com urgência. Em áudio em vez de chamada.</p>
                 
                 <strong className="text-green-700 block mb-1">✅ Como Carlos deveria agir:</strong>
                 <ul className="list-disc pl-5">
                     <li>Ligar para o número antigo</li>
                     <li>Pedir chamada de VÍDEO ("Me liga em vídeo que a gente resolve")</li>
                     <li>Regra: Nunca faça Pix baseado em áudio de número desconhecido</li>
                 </ul>
             </div>
         </div>

         <div className="bg-error-container/10 border border-error/20 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-error mb-2 flex items-center gap-2">⚠️ Casos Reais:</h4>
             <div className="space-y-3 text-[11px] text-error-on-container">
                 <div>
                     <strong>Família perdeu +R$ 700 mil:</strong>
                     <p className="mt-1">Uma família recebeu ligação de madrugada simulando sequestro. Com a voz manipulada do rapaz, cederam sob ameaças de duas horas. O rapaz estava bem, tudo era fraude.</p>
                 </div>
                 <div className="pt-2 border-t border-error/10">
                     <strong>Falsa voz de desaparecida:</strong>
                     <p className="mt-1">No RS, um policial usou IA para simular a voz da ex-companheira (que estava desaparecida) para atrair os pais dela, simulando pedidos de ajuda e acidentes.</p>
                 </div>
             </div>
         </div>

      </div>
    </div>
);

export const ChapterFourAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 4 <br/> VÍDEOS FALSOS DE FAMOSOS</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>O uso indevido da imagem de artistas, influenciadores e personalidades em campanhas falsas circula em redes sociais. A IA gera depoimentos induzindo à compra de produtos milagrosos ou transferências financeiras.</p>

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3">Casos Reais no Brasil:</h4>
             <ul className="space-y-3 text-[11px]">
                 <li className="flex gap-2">
                     <span className="text-xl">👩🏼</span>
                     <div>
                         <strong className="block text-primary">Gisele Bündchen (Kit antirrugas)</strong>
                         <p>Vídeos falsos da modelo promovendo produtos fictícios induziam vítimas a pagarem frete. Angélica, Juliette e Sabrina Sato também tiveram imagem roubada.</p>
                     </div>
                 </li>
                 <li className="flex gap-2">
                     <span className="text-xl">👨🏻</span>
                     <div>
                         <strong className="block text-primary">Marcos Mion (Falso Outback)</strong>
                         <p>Imagem e voz manipuladas para promover falsas promoções da rede de restaurantes.</p>
                     </div>
                 </li>
                 <li className="flex gap-2">
                     <span className="text-xl">👨🏻‍⚕️</span>
                     <div>
                         <strong className="block text-primary">Drauzio Varella (Cura milagrosa)</strong>
                         <p>Deepfake do médico explicando benefícios de "gotinhas de colágeno" enganou seguidores.</p>
                     </div>
                 </li>
                 <li className="flex gap-2">
                     <span className="text-xl">⛪</span>
                     <div>
                         <strong className="block text-primary">Papa e Frei Gilson (Pix religioso)</strong>
                         <p>Vídeo falso simulava o Papa induzindo fiéis a transferirem R$ 97 para sites fraudulentos.</p>
                     </div>
                 </li>
             </ul>
         </div>

         <div className="bg-white border-2 border-blue-100 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-blue-900 mb-4 flex items-center gap-2">🔹 CONVERSA SIMULADA 4.1: Anúncio falso no Facebook</h4>
             
             <div className="space-y-3 bg-[#F0F2F5] p-4 rounded-xl border border-gray-200">
                 <div className="flex items-center gap-2 mb-2">
                     <div className="w-8 h-8 bg-blue-600 font-bold text-white flex items-center justify-center rounded-full text-[10px]">FB</div>
                     <div>
                         <strong className="text-[11px] block">Doutor Famoso Saúde</strong>
                         <span className="text-[9px] text-gray-500">Patrocinado</span>
                     </div>
                 </div>
                 
                 <div className="bg-gray-800 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden">
                     <Video className="w-12 h-12 text-white/50" />
                     <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-white text-[10px]">
                         "Depois de 30 anos de medicina, encontrei o suplemento..."
                     </div>
                 </div>
                 
                 <div className="bg-white p-3 rounded-lg border border-gray-200">
                     <p className="text-[11px] font-bold text-gray-800 mb-2">O Colágeno Vitalis restaura a juventude da pele em 7 dias! Exclusivo com 50% de desconto!</p>
                     <button className="w-full bg-blue-600 text-white font-bold text-[11px] py-2 rounded-lg cursor-not-allowed opacity-80">GARANTIR MEU DESCONTO</button>
                 </div>
             </div>
             
             <div className="bg-surface-container-low p-4 rounded-xl mt-4 border border-outline-variant text-[11px]">
                 <strong className="text-error block mb-2">🔴 Sinais de Alerta:</strong>
                 <ul className="space-y-1 mb-4">
                     <li>❌ Promessas de curto prazo e absolutas ("milagrosas")</li>
                     <li>❌ Gatilho de urgência: "Exclusivo para seguidores hoje"</li>
                     <li>❌ Desconto irreal atrelado a link desconhecido</li>
                 </ul>
                 
                 <strong className="text-green-700 block mb-2">✅ Como se proteger:</strong>
                 <p>Não acredite em promessas vantajosas de dinheiro ou curas milagrosas via vídeo de rede social. Vá ao <strong>perfil verificado (com selo)</strong> da personalidade ver se a propaganda confere no feed oficial.</p>
             </div>
         </div>

         <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-amber-900 mb-3">Casos Internacionais de Deepfake</h4>
             <ul className="space-y-3 text-[11px] text-amber-900">
                 <li>
                     <strong>US$ 25 Milhões Roubados da Arup:</strong>
                     <p className="mt-1">Funcionário participou de vídeo-chamada com múltiplos diretores da empresa. Todos eram deepfakes (imagem e voz). Eles autorizaram 15 transferências de R$ 137 milhões.</p>
                 </li>
                 <li className="pt-2 border-t border-amber-200">
                     <strong>O golpe contra a Ferrari:</strong>
                     <p className="mt-1">Bandidos simularam a voz do Diretor-Executivo pedindo transferência urgente. Um funcionário fez uma simples "pergunta pessoal" e a IA não soube responder, abortando o golpe.</p>
                 </li>
             </ul>
             <div className="bg-white p-3 mt-3 rounded border border-amber-100 text-center">
                 <p className="font-bold text-amber-800 italic">💡 A lição da Ferrari: Uma simples pergunta pessoal derrotou um golpe milionário.</p>
             </div>
         </div>

      </div>
    </div>
);

export const ChapterFiveAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 5 <br/> FALSO FAMILIAR COM IA EM VÍDEO</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>Conforme Francisco Gomes Júnior, o uso da voz do familiar somado à pressão emocional faz com que a pessoa aja por impulso sem verificar a veracidade.</p>

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3">Os 3 ingredientes do golpe emocional:</h4>
             <div className="grid grid-cols-1 gap-3 text-[11px]">
                 <div className="flex items-start gap-3 bg-white p-3 rounded border border-outline-variant">
                     <span className="text-xl">🎙️</span>
                     <div>
                         <strong className="block text-primary">1. Voz familiar (Reconhecimento)</strong>
                         <p>A IA clona a voz de alguém que você ama para ganhar confiança.</p>
                     </div>
                 </div>
                 <div className="flex items-start gap-3 bg-white p-3 rounded border border-outline-variant">
                     <span className="text-xl">⏰</span>
                     <div>
                         <strong className="block text-primary">2. Urgência extrema (Pressão)</strong>
                         <p>"Aconteceu agora!", "Preciso do pix AGORA!" impede a análise lógica.</p>
                     </div>
                 </div>
                 <div className="flex items-start gap-3 bg-white p-3 rounded border border-outline-variant">
                     <span className="text-xl">💔</span>
                     <div>
                         <strong className="block text-primary">3. Emoção Intensa (Pânico)</strong>
                         <p>Choro, desespero e medo desligam seu raciocínio crítico.</p>
                     </div>
                 </div>
             </div>
         </div>

         <div className="bg-white border-2 border-purple-100 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-purple-900 mb-4 flex items-center gap-2">🔹 CONVERSA SIMULADA 5.1: Videochamada falsa</h4>
             
             <div className="space-y-3 bg-[#E5F0ED] p-4 rounded-xl border border-gray-300">
                 <div className="flex justify-center mb-2"><span className="bg-green-600 text-white text-[10px] px-3 py-1 rounded-full font-bold">📲 CHAMADA DE VÍDEO</span></div>
                 
                 <div className="bg-black/80 aspect-video rounded-lg relative overflow-hidden flex flex-col justify-end p-3">
                     <div className="text-white text-[11px] mb-2 font-bold italic">
                         "Pai! Socorro me ajuda...<br/>Teve uma briga na festa, a polícia prendeu todo mundo, eu preciso de fiança de 3 mil!"
                     </div>
                     <div className="flex gap-2 justify-center">
                         <div className="w-8 h-8 rounded-full bg-red-500"></div>
                         <div className="w-8 h-8 rounded-full bg-green-500"></div>
                     </div>
                 </div>
                 
                 <p className="text-[11px]"><strong>Seu João:</strong> Marcos?! Eu tô te vendo, filho! Calma!</p>
                 <p className="text-[11px]"><strong>"Marcos" (deepfake):</strong> Pai, é urgente! Se não pagar até meia-noite eu fico preso!</p>
             </div>
             
             <div className="bg-error/10 border border-error/20 p-4 rounded-xl mt-4 text-[11px]">
                 <strong className="text-error block mb-2">🔴 SINAIS DE ALERTA EM VIDEOCHAMADA DEEPFAKE:</strong>
                 <ul className="space-y-1 text-error-on-container">
                     <li>❌ Imagem com leve atraso ou "borrões/travando" nas bordas do rosto.</li>
                     <li>❌ Olhos parecem "mortos" ou o piscar não é natural.</li>
                     <li>❌ Boca não sincroniza perfeitamente com a fala (dublagem ruim).</li>
                     <li>❌ Iluminação do rosto do "vídeo" não bate com o quarto escuro atrás.</li>
                     <li>❌ Fundo muito escuro: Eles fazem de propósito para esconder as falhas da IA.</li>
                 </ul>
             </div>
             
             <div className="bg-green-50 border border-green-200 p-4 rounded-xl mt-4 text-[11px] text-green-900">
                 <strong className="block mb-2">✅ COMO SEU JOÃO DEVERIA AGIR:</strong>
                 <ul className="space-y-1">
                     <li>📵 Desligar! Ligar ele mesmo para o número verdadeiro do filho.</li>
                     <li>❓ Pedir para a pessoa virar o rosto 90 graus de lado (O deepfake quase sempre falha e distorce a imagem de perfil).</li>
                     <li>❓ Fazer pergunta pessoal que só filho saberia.</li>
                 </ul>
                 <p className="font-bold border-t border-green-200 pt-2 mt-2">Mesmo vendo o rosto e ouvindo a voz: hoje, a tela também mente.</p>
             </div>
         </div>

      </div>
    </div>
);

export const ChapterSixAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 6 <br/> GOLPES POLÍTICOS E EMOCIONAIS</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>Além de golpes financeiros diretos, a IA também é usada para espalhar desinformação e roubar dados através de conteúdos emocionais ou ganchos governamentais falsos.</p>
         
         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3">Exemplos reais de golpes com deepfake:</h4>
             <ul className="space-y-4 text-[11px]">
                 <li className="flex gap-3 bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                     <span className="text-xl">📺</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">Apresentadores de TV Forjados</strong>
                         <p>Posts exibem apresentadores como Celso Portiolli, Fátima Bernardes, Rodrigo Faro e César Tralli gerados por IA, manipulando o conteúdo real para fazê-los dizer coisas que nunca disseram.</p>
                     </div>
                 </li>
                 <li className="flex gap-3 bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                     <span className="text-xl">💰</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">Falso Programa "Resgata Brasil"</strong>
                         <p>Vídeos falsos anunciam programas do governo que não existem, visando roubar dados pessoais das pessoas (phishing).</p>
                     </div>
                 </li>
                 <li className="flex gap-3 bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                     <span className="text-xl">📝</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">Falso concurso do IBAMA</strong>
                         <p>Criminosos recriam sites idênticos aos do Governo Federal anunciando concursos inexistentes para roubar taxas de inscrição e dados.</p>
                     </div>
                 </li>
                 <li className="flex gap-3 bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                     <span className="text-xl">👤</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">Pessoas comuns como alvos</strong>
                         <p>A tecnologia não atinge apenas figuras públicas. Pessoas comuns também têm seus vídeos ou fotos em redes sociais capturados e editados por criminosos para servirem de isca financeira.</p>
                     </div>
                 </li>
             </ul>
         </div>

         <div className="bg-error-container/20 border border-error/30 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-error mb-2">👵 O Público Mais Vulnerável: Nossos Idosos</h4>
             <p className="text-[11px] mb-3">Dados divulgados em 2026 mostram que <strong>82% dos idosos</strong> já foram alvo de tentativas de golpes digitais e <strong>12% sofreram fraudes</strong>. 68% desse público afirma não conseguir se proteger.</p>
             <p className="text-[11px] font-bold text-error">🔴 Se você tem pais, avós ou familiares idosos, este conteúdo é urgente para compartilhar com eles.</p>
         </div>

         <div className="bg-primary border-2 border-primary/20 p-5 rounded-2xl mt-4 text-on-primary">
             <h4 className="font-black text-sm flex items-center gap-2 mb-2 uppercase">✅ Regra Universal</h4>
             <p className="text-[12px] font-bold">🚫 Se um vídeo ou áudio pede dinheiro, dados pessoais ou cliques urgentes — não importa quem pareça estar falando — PARE e VERIFIQUE antes de agir.</p>
         </div>

      </div>
    </div>
);

export const ChapterSevenAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 7 <br/> COMO IDENTIFICAR VOZ FALSA (DEEPVOICE)</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>Identificar um áudio ou ligação falsa exige atenção a detalhes que a inteligência artificial ainda tem dificuldade em replicar. Como saber se a voz do outro lado é um "robô" disfarçado?</p>
         
         <h4 className="font-bold text-sm text-on-surface mt-4 mb-2">Sinais de que uma voz foi clonada por IA:</h4>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">🫁</span> Sem respiração</strong>
                 <p>Humanos respiram entre frases. A IA frequentemente não reproduz pausas para tomada de ar, falando continuamente.</p>
             </div>
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">🤖</span> Ritmo mecânico</strong>
                 <p>A fala pode parecer "perfeita demais", uniforme, sem naturais tropeços, "ééés", ou vícios de linguagem nossos.</p>
             </div>
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">😐</span> Emoção artificial</strong>
                 <p>O tom pode parecer forçado ou não bater com o pânico do que está sendo dito (emoção desconectada do assunto).</p>
             </div>
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">⏸️</span> Pausas estranhas</strong>
                 <p>Pausas bem no meio de palavras ou em momentos da frase que não fazem sentido na fala natural.</p>
             </div>
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">🗣️</span> Sem sotaque local</strong>
                 <p>A IA tenta clonar mas frequentemente perde as gírias locais e "manias" da pessoa falar.</p>
             </div>
             <div className="bg-white p-3 border border-outline-variant rounded-lg shadow-sm">
                 <strong className="flex items-center gap-2 text-primary mb-1"><span className="text-lg">🔊</span> Áudio "limpo demais"</strong>
                 <p>Ligações reais têm ruído de fundo (vento, trânsito). Áudio de estúdio suspeitosamente mudo atrás da voz.</p>
             </div>
         </div>

         <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant mt-4">
             <h4 className="font-bold text-sm text-center mb-4">COMPARAÇÃO VISUAL</h4>
             <div className="flex flex-col gap-2 text-[11px]">
                 <div className="flex bg-white rounded overflow-hidden border border-outline-variant">
                     <div className="w-1/3 p-2 bg-gray-50 border-r border-outline-variant font-bold text-center flex items-center justify-center">O que procurar</div>
                     <div className="w-1/3 p-2 border-r border-outline-variant text-green-700 bg-green-50/30 text-center">
                         <strong>✅ Áudio Real</strong>
                     </div>
                     <div className="w-1/3 p-2 text-error bg-error/5 text-center">
                         <strong>❌ Falso (IA)</strong>
                     </div>
                 </div>
                 <div className="flex bg-white rounded overflow-hidden border border-outline-variant">
                     <div className="w-1/3 p-2 bg-gray-50 border-r border-outline-variant font-bold flex items-center justify-center text-center">Respiração</div>
                     <div className="w-1/3 p-2 border-r border-outline-variant text-green-900 bg-green-50/30 flex items-center">Pausas para respirar entre frases</div>
                     <div className="w-1/3 p-2 text-error-on-container bg-error/5 flex items-center">Fala contínua sem respirar</div>
                 </div>
                 <div className="flex bg-white rounded overflow-hidden border border-outline-variant">
                     <div className="w-1/3 p-2 bg-gray-50 border-r border-outline-variant font-bold flex items-center justify-center text-center">Ruído</div>
                     <div className="w-1/3 p-2 border-r border-outline-variant text-green-900 bg-green-50/30 flex items-center">Presente e natural do ambiente</div>
                     <div className="w-1/3 p-2 text-error-on-container bg-error/5 flex items-center">Limpo ou estático demais</div>
                 </div>
             </div>
         </div>

         <div className="bg-blue-50 border-2 border-blue-200 p-5 rounded-2xl mt-4 shadow-sm">
             <h4 className="font-bold text-sm flex items-center gap-2 mb-3 text-blue-900">
                 <span className="text-xl">🛡️</span> O Teste Mestre: A Pergunta que a IA ignora
             </h4>
             <p className="text-[11px] text-blue-800 mb-3">Se desconfiar, interrompa e faça uma <strong>pergunta pessoal</strong>. IA não tem acesso a suas memórias.</p>
             <ul className="space-y-2 text-[11px] mb-4 bg-white p-3 rounded-lg border border-blue-100 italic font-medium text-blue-900 shadow-sm">
                 <li>"Como chama o cachorro do meu primo que morreu?"</li>
                 <li>"Onde nós fomos no seu último aniversário?"</li>
                 <li>"Qual era a nossa palavra de segurança mesmo?"</li>
             </ul>
             <div className="text-[10px] bg-blue-100 p-3 rounded-lg text-blue-900 font-bold border border-blue-200">
                 Lembre-se do caso Ferrari: Uma simples pergunta pessoal foi o suficiente para derrotar um golpe sofisticado contra uma empresa bilionária. Se funciona para eles, funciona para você.
             </div>
         </div>

      </div>
    </div>
);

export const ChapterEightAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 8 <br/> COMO IDENTIFICAR VÍDEO FALSO (DEEPFAKE)</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>Além da voz, as images de vídeo (Deepfakes) também estão sendo forjadas. Felizmente, processar vídeo demanda muita energia, e a IA ainda deixa "marcas d'água" visíveis de erros se você souber onde olhar.</p>
         
         <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-4">🕵️‍♂️ 8 Sinais Visuais de Deepfake:</h4>
             <div className="space-y-4 text-[11px]">
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">👁️</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">1. Olhos que não piscam direito</strong>
                         <p className="text-on-surface-variant text-[11px]">Olhar fixo, inorgânico ou um pestanejo automático e bizarro. Reflexos de luz incoerentes entre as pupilas.</p>
                     </div>
                 </div>
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">👄</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">2. Atraso labial (Dublagem Ruim)</strong>
                         <p className="text-on-surface-variant text-[11px]">O movimento dos lábios não corresponde exatamente ao som (boca patinada).</p>
                     </div>
                 </div>
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">😊</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">3. Expressões robóticas</strong>
                         <p className="text-on-surface-variant text-[11px]">O rosto parece rígido em sua base com o pescoço. Emoções falsas em relação ao cenário.</p>
                     </div>
                 </div>
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">💡</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">4. Iluminação Falsa</strong>
                         <p className="text-on-surface-variant text-[11px]">O rosto da pessoa recebe luz de um lado, mas as sombras e o fundo sugerem que a luz vem do teto ou de outra janela. Inconsistência luminosa.</p>
                     </div>
                 </div>
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">💇</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">5. Cabelos "colados"</strong>
                         <p className="text-on-surface-variant text-[11px]">A IA odeia desenhar fios soltos. Se o cabelo não tem posição, não possui frizz ou é em "bloco" único, desconfie.</p>
                     </div>
                 </div>
                 <div className="flex gap-3 pb-3 border-b border-outline-variant/30">
                     <span className="text-2xl mt-1">🦷</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">6. Dentes Indefinidos</strong>
                         <p className="text-on-surface-variant text-[11px]">Observe se há "contornos". Frequentemente os dentes gerados vêm como um borrão branco esfumaçado ao invés de dentes individuais.</p>
                     </div>
                 </div>
                 <div className="flex gap-3">
                     <span className="text-2xl mt-1">🎨</span>
                     <div>
                         <strong className="block text-primary text-sm mb-1">7. Tons Bicolores</strong>
                         <p className="text-on-surface-variant text-[11px]">Desníveis bizarros entre o tom de pele do queixo pro peito: a IA costuma não acertar o degradê.</p>
                     </div>
                 </div>
             </div>
         </div>

         <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant mt-4">
             <h4 className="font-bold text-sm text-center mb-4">VÍDEO REAL vs. VÍDEO FALSO</h4>
             <div className="flex flex-col gap-2 text-[11px]">
                 <div className="grid grid-cols-3 bg-gray-50 rounded font-bold border border-outline-variant">
                     <div className="p-2 border-r border-outline-variant text-center flex items-center justify-center">O que Checar</div>
                     <div className="p-2 border-r border-outline-variant text-center text-green-700">Real ✅</div>
                     <div className="p-2 text-center text-error">Falso ❌</div>
                 </div>
                 <div className="grid grid-cols-3 bg-white border border-outline-variant rounded">
                     <div className="p-2 bg-gray-50 border-r border-outline-variant font-bold flex items-center justify-center text-center">Bordas Faciais</div>
                     <div className="p-2 border-r border-outline-variant text-green-900 flex items-center">Perfeitamente aderentes, fundem na pele.</div>
                     <div className="p-2 text-error-on-container flex items-center">Borradas, como uma máscara mal colada ao redor do rosto.</div>
                 </div>
                 <div className="grid grid-cols-3 bg-white border border-outline-variant rounded">
                     <div className="p-2 bg-gray-50 border-r border-outline-variant font-bold flex items-center justify-center text-center">Movimentos</div>
                     <div className="p-2 border-r border-outline-variant text-green-900 flex items-center">Fluidos e naturais ao virar o rosto.</div>
                     <div className="p-2 text-error-on-container flex items-center">Rostos distorcem muito no perfil ou rigidez dura ao virar a cabeça.</div>
                 </div>
             </div>
         </div>

         <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-2xl mt-4 shadow-sm text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                 <span className="text-6xl">🐌</span>
             </div>
             <h4 className="font-black text-sm flex items-center justify-center gap-2 mb-3 text-amber-900 uppercase relative z-10">
                 <span className="text-xl">🐌</span> Dica Mestre: Assista em Câmera Lenta
             </h4>
             <p className="text-[11px] text-amber-900 font-medium relative z-10">As falhas na IA que "passam voando" rápido viram aberrações ao reduzir a velocidade do vídeo. Os borrões são evidentes e a falta de lábios é gritante. Diminua a velocidade, dê zoom e confira com calma.</p>
         </div>

      </div>
    </div>
);

export const ChapterNineAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 9 <br/> COMO CONFIRMAR A IDENTIDADE DE ALGUÉM</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <p>Sempre que receber uma ligação, áudio ou vídeo pedindo dinheiro ou dados siga o <strong>Protocolo de Verificação em 4 Passos</strong>:</p>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
             <div className="bg-white p-4 rounded-xl border border-outline-variant shadow-sm flex gap-3">
                 <div className="text-2xl mt-1">1️⃣</div>
                 <div>
                     <strong className="block text-primary text-sm mb-1 uppercase tracking-wide">⏸️ PARE</strong>
                     <p className="text-[11px] text-on-surface-variant">Não faça nada no impulso. Respire. O golpista quer que você aja sem pensar.</p>
                 </div>
             </div>
             <div className="bg-white p-4 rounded-xl border border-outline-variant shadow-sm flex gap-3">
                 <div className="text-2xl mt-1">2️⃣</div>
                 <div>
                     <strong className="block text-primary text-sm mb-1 uppercase tracking-wide">📵 DESLIGUE</strong>
                     <p className="text-[11px] text-on-surface-variant">Encerre a ligação ou pare de responder. Ligue de volta para o número REAL da pessoa.</p>
                 </div>
             </div>
             <div className="bg-white p-4 rounded-xl border border-outline-variant shadow-sm flex gap-3">
                 <div className="text-2xl mt-1">3️⃣</div>
                 <div>
                     <strong className="block text-primary text-sm mb-1 uppercase tracking-wide">🔑 PERGUNTE</strong>
                     <p className="text-[11px] text-on-surface-variant">Use a palavra de segurança ou faça uma pergunta pessoal que só aquela pessoa saberia.</p>
                 </div>
             </div>
             <div className="bg-white p-4 rounded-xl border border-outline-variant shadow-sm flex gap-3">
                 <div className="text-2xl mt-1">4️⃣</div>
                 <div>
                     <strong className="block text-primary text-sm mb-1 uppercase tracking-wide">✅ CONFIRME</strong>
                     <p className="text-[11px] text-on-surface-variant">Só tome uma decisão financeira depois de confirmar por um segundo canal.</p>
                 </div>
             </div>
         </div>

         <div className="bg-purple-50 p-5 rounded-2xl border-2 border-purple-200 mt-4 shadow-sm">
             <h4 className="font-black text-sm text-purple-900 mb-3 flex items-center gap-2">🔑 PALAVRA DE SEGURANÇA</h4>
             <p className="text-[11px] text-purple-800 mb-4">É uma combinação secreta que só a sua família conhece, usada para confirmar identidade em emergências.</p>
             
             <strong className="block text-[11px] text-purple-900 mb-2 uppercase">Regras para criar a sua:</strong>
             <ul className="space-y-2 text-[11px] bg-white p-3 rounded border border-purple-100">
                 <li className="flex justify-between border-b pb-2"><span className="text-on-surface-variant">Não usar dados públicos</span> <span><strong className="text-green-700">"Abacaxi roxo"</strong> <span className="text-error ml-2">❌ Nome do pet</span></span></li>
                 <li className="flex justify-between border-b pb-2 pt-1"><span className="text-on-surface-variant">Fácil de lembrar</span> <span><strong className="text-green-700">"Café com leite"</strong> <span className="text-error ml-2">❌ Código alfanumérico</span></span></li>
                 <li className="flex justify-between border-b pb-2 pt-1"><span className="text-on-surface-variant">Impossível de adivinhar</span> <span><strong className="text-green-700">"Tartaruga veloz"</strong> <span className="text-error ml-2">❌ Data de aniversário</span></span></li>
                 <li className="flex justify-between pt-1"><span className="text-on-surface-variant">Mesma para toda a família</span> <span><strong className="text-green-700">Todos sabem a mesma</strong> <span className="text-error ml-2">❌ Cada um com uma</span></span></li>
             </ul>
             
             <div className="mt-4 bg-[#E5F0ED] p-3 rounded-xl border border-green-200">
                 <strong className="block text-green-900 text-[11px] mb-2 uppercase tracking-wide">Como usar na prática:</strong>
                 <p className="text-[11px] text-green-800 mb-2">Se receber ligação de emergência de um familiar:</p>
                 <div className="bg-white p-2 rounded text-[11px] font-bold mb-2">Você: "Antes de mais nada, qual é a nossa palavra?"</div>
                 <p className="text-[11px] text-green-700 flex items-center gap-1 mb-1">✅ <strong>Resposta correta:</strong> "Café com leite" → É a pessoa real.</p>
                 <p className="text-[11px] text-error flex items-center gap-1">❌ <strong>Resposta errada/hesitação:</strong> É GOLPE. Desligue imediatamente.</p>
             </div>
         </div>

         <div className="bg-surface-container-low p-5 border border-outline-variant rounded-2xl mt-4">
             <h4 className="font-bold text-sm mb-3">❓ Banco de perguntas anti-deepfake (para famílias)</h4>
             <p className="text-[11px] mb-3">Combine com sua família uma lista de perguntas que <strong>só vocês saberiam</strong>:</p>
             <ul className="list-decimal pl-5 space-y-2 text-[11px]">
                 <li><strong>"Qual o nome do nosso cachorro/gato?"</strong> (Informação privada)</li>
                 <li><strong>"Onde passamos o último Natal?"</strong> (Memória pessoal)</li>
                 <li><strong>"Qual o apelido que a vovó te dá?"</strong> (Só a família sabe)</li>
                 <li><strong>"Qual foi o último filme que vimos juntos?"</strong> (Experiência compartilhada)</li>
             </ul>
         </div>

      </div>
    </div>
);

export const ChapterTenAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-purple-800 leading-tight">📖 CAPÍTULO 10 <br/> O CAMPO DE BATALHA</h3>
          <div className="w-12 h-1 bg-purple-600 rounded-full mt-1"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <div className="bg-error-container/20 p-5 rounded-2xl border border-error/30 mt-2 shadow-sm">
             <h4 className="font-bold text-sm text-error mb-3 flex items-center gap-2">⚠️ Ferramentas dos Criminosos</h4>
             <p className="text-[10px] text-error uppercase font-bold mb-3">Importante: Estas ferramentas foram criadas para fins legítimos, mas golpistas as utilizam de forma maliciosa.</p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                 <div className="bg-white p-3 rounded-lg border border-error/20">
                     <strong className="block text-error">ElevenLabs / Respeecher</strong>
                     <p className="text-on-surface-variant mt-1">Geram vozes sintéticas e clonam áudios com alta fidelidade a partir de arquivos curtos.</p>
                 </div>
                 <div className="bg-white p-3 rounded-lg border border-error/20">
                     <strong className="block text-error">Plataformas Face Swap</strong>
                     <p className="text-on-surface-variant mt-1">Trocam rostos em vídeos em tempo real para videochamadas falsas.</p>
                 </div>
             </div>
             
             <div className="mt-4 bg-error/5 p-4 rounded-xl border border-error/20">
                 <strong className="block text-error uppercase mb-1">Crime as a Service</strong>
                 <p className="text-[11px] text-error-on-container">Hoje existe o <em>Fraud-as-a-Service</em>. Plataformas permitem que qualquer leigo assine ferramentas prontas de falsificação. A democratização da IA reduziu o custo e a exigência para se aplicar golpes complexos.</p>
             </div>
         </div>

         <div className="bg-green-50 p-5 rounded-2xl border-2 border-green-200 mt-4 shadow-sm">
             <h4 className="font-bold text-sm text-green-900 mb-3 flex items-center gap-2">🛡️ Ferramentas de Defesa (Detectores)</h4>
             <p className="text-[11px] text-green-800 mb-3">Nenhuma ferramenta é 100% infalível, mas elas ajudam a identificar sinais de IA em áudio/vídeo.</p>
             <ul className="space-y-2 text-[11px] bg-white p-3 rounded-xl border border-green-100">
                 <li className="flex justify-between border-b pb-2"><strong className="text-green-800">Deepware Scanner</strong> <span className="text-on-surface-variant">Site gratuito direto pelo navegador.</span></li>
                 <li className="flex justify-between border-b pb-2 pt-1"><strong className="text-green-800">Sensity AI</strong> <span className="text-on-surface-variant">Detecção multimodal (vídeo, áudio).</span></li>
                 <li className="flex justify-between border-b pb-2 pt-1"><strong className="text-green-800">Google SynthID</strong> <span className="text-on-surface-variant">Marcas d'água invisíveis em imagens IA.</span></li>
                 <li className="flex justify-between pt-1"><strong className="text-green-800">Busca Reversa</strong> <span className="text-on-surface-variant">Usando Google Lens para imagens suspeitas.</span></li>
             </ul>
         </div>

         <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant mt-4">
             <h4 className="font-bold text-sm text-center mb-3">📲 Como verificar um vídeo suspeito com o Google Lens</h4>
             <ol className="list-decimal pl-6 space-y-2 text-[11px] font-medium">
                 <li>Faça uma captura de tela (print) do vídeo falso.</li>
                 <li>Abra o aplicativo ou site do <strong>Google Lens</strong> e envie o print.</li>
                 <li>Verifique se a mesma imagem aparece em sites originais (onde recortaram o rosto).</li>
                 <li>Pesquise no Google: <em>"[nome da pessoa] + golpe + deepfake"</em>.</li>
             </ol>
         </div>

      </div>
    </div>
);

export const MegaChecklistAI: React.FC = () => (
    <div className="flex flex-col gap-4 text-xs mt-8 mb-8 pb-8 border-b-2 border-outline-variant/30">
        <h3 className="font-display font-black text-xl text-primary leading-tight text-center uppercase">📋 MEGA CHECKLIST DE PROTEÇÃO</h3>
        
        <div className="bg-primary/5 p-5 rounded-2xl border border-primary/20 mt-2">
            <h4 className="font-bold text-sm text-primary mb-3">✅ PREVENÇÃO (Faça AGORA)</h4>
            <ul className="space-y-3 text-[11px]">
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span><strong>Criar PALAVRA DE SEGURANÇA</strong> com toda a família.</span>
                </li>
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span><strong>Combinar 3 perguntas pessoais</strong> anti-deepfake.</span>
                </li>
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span><strong>Tornar perfis de redes sociais PRIVADOS</strong> para evitar extração de áudio/vídeo.</span>
                </li>
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span>Nunca atender ligações de números desconhecidos sem verificar depois.</span>
                </li>
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span>Reduzir limite do Pix diário e ativar verificação de 2 fatores.</span>
                </li>
                <li className="flex items-start gap-2">
                    <input type="checkbox" className="mt-0.5 accent-primary w-4 h-4" />
                    <span className="text-error font-bold">Ensinar familiares idosos sobre esses golpes urgentes!</span>
                </li>
            </ul>
        </div>
        
        <div className="bg-error/10 p-5 rounded-2xl border border-error/20 mt-2">
            <h4 className="font-bold text-sm text-error mb-3">🔴 SE RECEBER MATERIAL SUSPEITO</h4>
            <ol className="list-decimal pl-5 space-y-2 text-[11px] font-bold text-error-on-container">
                <li>PARE — não tome decisão no impulso.</li>
                <li>DESLIGUE — não importa quem pareça ser.</li>
                <li>LIGUE de volta para o número REAL da pessoa.</li>
                <li>PERGUNTE a palavra de segurança ou uma pergunta íntima.</li>
                <li>NUNCA faça Pix durante surtos de "emergência".</li>
            </ol>
        </div>
    </div>
);

export const EmotionalSectionAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 pb-8">
        <h3 className="font-display font-black text-xl text-pink-600 leading-tight text-center uppercase">❤️ A PARTE MAIS IMPORTANTE DESTE GUIA</h3>
        
        <div className="bg-white p-6 rounded-2xl border border-pink-200 shadow-md text-center">
            <h4 className="font-bold text-base text-pink-800 mb-4">Por que os golpes com IA funcionam tão bem?</h4>
            <p className="text-sm font-medium mb-4">Os golpistas não hackeiam seu celular.<br/><strong>Eles hackeiam seus sentimentos.</strong></p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left mb-6">
                <div className="bg-pink-50 p-3 rounded-lg border border-pink-100">
                    <strong className="block text-pink-900 text-[11px] mb-1">💔 Amor</strong>
                    <p className="text-[10px] text-pink-800">"Mãe, me ajuda!" ativa instinto de proteção puro.</p>
                </div>
                <div className="bg-pink-50 p-3 rounded-lg border border-pink-100">
                    <strong className="block text-pink-900 text-[11px] mb-1">😱 Medo</strong>
                    <p className="text-[10px] text-pink-800">"Tô no hospital" — o pânico desliga o raciocínio.</p>
                </div>
                <div className="bg-pink-50 p-3 rounded-lg border border-pink-100">
                    <strong className="block text-pink-900 text-[11px] mb-1">⏰ Urgência</strong>
                    <p className="text-[10px] text-pink-800">"Preciso AGORA!" impede você de raciocinar com calma.</p>
                </div>
                <div className="bg-pink-50 p-3 rounded-lg border border-pink-100">
                    <strong className="block text-pink-900 text-[11px] mb-1">🚫 Isolamento</strong>
                    <p className="text-[10px] text-pink-800">"Não liga pra ninguém!" impede averiguações reais.</p>
                </div>
            </div>
            
            <div className="bg-pink-600 text-white p-4 rounded-xl mb-6">
                <strong className="block text-sm uppercase mb-1">A Regra de Ouro:</strong>
                <p className="text-base font-black">QUANTO MAIS URGENTE O PEDIDO, MAIS DEVAGAR VOCÊ DEVE AGIR.</p>
                <p className="text-[11px] mt-2 opacity-90">O golpista precisa que você aja rápido. Sua defesa é agir devagar.</p>
            </div>
            
            <div className="text-left bg-gradient-to-br from-pink-50 to-purple-50 p-5 rounded-xl border border-pink-100 italic">
                <strong className="block text-pink-900 text-sm mb-3">Carta às mães, pais e avós:</strong>
                <p className="text-[11px] text-pink-800 mb-2">"Se você receber uma ligação do seu filho chorando e pedindo dinheiro, o golpista está contando que o seu amor vai ser mais forte que a sua razão."</p>
                <p className="text-[11px] text-pink-800 mb-2">"Mas agora você tem a palavra de segurança. O protocolo."</p>
                <p className="text-[11px] text-pink-900 font-bold mt-3">"O maior ato de amor não é dar dinheiro na hora do pânico. É desligar, respirar e LIGAR DE VOLTA para a pessoa. Desligar a ligação suspeita não é falta de amor. É proteção."</p>
            </div>
        </div>
    </div>
);

export const FutureSectionAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-4 pb-8">
        <h3 className="font-display font-black text-xl text-gray-800 leading-tight">🚨 O QUE VEM DEPOIS: FUTURO</h3>
        
        <div className="bg-gray-100 p-5 rounded-2xl border border-gray-300">
            <p className="text-[11px] mb-4">Relatórios projetam que veremos em breve a ascensão de "Agentes de fraude" executando golpes inteiros 100% automatizados.</p>
            
            <ul className="space-y-3 text-[11px] mb-4">
                <li className="flex gap-2"><span className="text-lg">🤖</span> <span><strong>Agentes autônomos:</strong> IAs que operam golpes inteiros sem intervenção humana.</span></li>
                <li className="flex gap-2"><span className="text-lg">🎭</span> <span><strong>Deepfakes ao vivo:</strong> Chamadas de vídeo onde o rosto muda na hora com perfeição absoluta.</span></li>
                <li className="flex gap-2"><span className="text-lg">🆔</span> <span><strong>Documentos falsos por IA:</strong> 1 em cada 50 identidades falsas hoje já usa geração por software.</span></li>
            </ul>
            
            <div className="bg-gray-800 text-white p-4 rounded-xl mt-4">
                <strong className="block text-sm uppercase mb-2 text-center text-gray-300">A Defesa que não fica obsoleta</strong>
                <p className="text-center font-medium italic text-[11px]">"O problema não é a tecnologia em si, mas o uso sem critério. A IA redefine o que é perceber confiança. A resposta está na criação de <strong>novos hábitos de verificação antes de qualquer decisão.</strong>"</p>
            </div>
        </div>
    </div>
);

export const FinalSummaryAI: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-4 mb-24">
        <div className="bg-gradient-to-br from-purple-800 to-indigo-900 text-white p-6 rounded-3xl shadow-xl text-center">
            <h3 className="font-display font-black text-2xl mb-2 text-purple-200">Em 2026, ver e ouvir <br/>não é mais crer.</h3>
            <p className="text-base font-bold mb-6">Verificar é crer.</p>
            
            <div className="text-left bg-white/10 p-5 rounded-2xl border border-white/20 mb-6 backdrop-blur-sm">
                <h4 className="font-bold text-sm mb-3 uppercase tracking-wider text-purple-200 text-center">7 Regras de Ouro</h4>
                <ul className="space-y-3 text-[11px] font-medium">
                    <li className="flex gap-2"><span>1.</span> <span>Crie uma palavra de segurança com a família.</span></li>
                    <li className="flex gap-2"><span>2.</span> <span>Ligação de emergência? Desligue e ligue no número real.</span></li>
                    <li className="flex gap-2"><span>3.</span> <span>Faça perguntas difíceis que a IA ignora.</span></li>
                    <li className="flex gap-2"><span>4.</span> <span>Limite postagens de áudio/vídeo em perfis públicos.</span></li>
                    <li className="flex gap-2"><span>5.</span> <span>Famoso recomendando algo? Vá no feed oficial pesquisar.</span></li>
                    <li className="flex gap-2 text-pink-300"><span>6.</span> <span>Quanto mais urgente o pedido, MAIS DEVAGAR você age.</span></li>
                    <li className="flex gap-2 font-bold text-white"><span>7.</span> <span>Compartilhe este material com seus idosos e familiares.</span></li>
                </ul>
            </div>
            
            <p className="font-medium italic opacity-90 text-[12px] bg-black/20 p-4 rounded-xl border border-black/10">"A IA pode clonar a voz de quem você ama.<br/>Mas ela nunca vai clonar o amor de verdade. <br/>A diferença está na verificação."</p>
        </div>
    </div>
);